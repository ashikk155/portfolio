/** One particle cloud, eleven scenes. uA and uB pick the scenes, uF morphs between them. */
export const vertexShader = `
attribute vec3 house,road,body,hand,photo,cap,hello;
attribute vec4 r;
uniform float uT,uF,uI,uS,uV,uSmall;
uniform int uA,uB;
uniform vec3 uM,uK,uOff[11];
varying float vH,vA;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 shape(int i,out float h,out float al){
  h=0.;al=1.;vec3 p;float t=uT;
  if(i==0){p=position;p.z+=sin(p.x*1.6+t*1.4)*.16;p.y+=sin(p.x*1.1+t*1.1)*.05;h=smoothstep(-.2,.9,sin(p.x*.75-t*.55));}
  else if(i==1){float a=r.x*6.2832+t*(.05+.1*r.y),R=2.6+r.y*3.6;p=vec3(cos(a)*R,sin(a*3.+t*.5+r.y*6.)*.35+(r.z-.5)*.5,sin(a)*R*.8-1.5);
    p.yz=rot(.5)*p.yz;p.xy=rot(-.28)*p.xy;h=step(.88,r.w);al=.32;}
  else if(i==2){
    if(r.x<.3){float a=r.y*6.2832,b=r.z*6.2832,R=1.75+.13*cos(b);p=vec3(.13*sin(b),sin(a)*R,cos(a)*R);p.xz=rot(.62+sin(t*.4)*.12)*p.xz;}
    else{float u=fract(r.y+t*.1*(.6+r.z*.8)),x=mix(-3.1,3.1,u),d=step(r.w,.4),a=r.x*43.,q=.42+.58*smoothstep(0.,2.6,abs(x));
      p=vec3(x,sin(a)*1.35*q*sqrt(r.z),cos(a)*1.35*q*sqrt(r.z));
      if(d>.5&&x>0.)p=vec3(-x*.75,sin(a)*(.4+x*.95),cos(a)*(.4+x*.95));
      h=d*smoothstep(-1.6,-.1,x);p.xz=rot(.62)*p.xz;}}
  else if(i==3){p=house;if(r.x<.34){float b=pow(abs(sin(t*1.7)),6.)*.16;vec2 c=vec2(0.,-.69);p.xy=c+(p.xy-c)*(1.+b);p.z*=2.4;h=1.;}p.xz=rot(sin(t*.5)*.38)*p.xz;}
  else if(i==4){
    if(r.x<.46)p=road;
    else{float lane=floor(r.z*6.)-2.5,dir=mod(lane+.5,2.)<.5?1.:-1.,car=floor(r.y*13.)/13.+fract(r.y*131.)*.022,
      u=(fract(car+dir*t*(.035+.012*fract(lane*3.7)))-.5)*6.2,o=dir*.07+(fract(r.y*977.)-.5)*.07;
      p=r.w<.5?vec3(u,.04,lane*1.05+o):vec3(lane*1.05+o,.04,u);p.y+=fract(r.x*77.)*.09;h=1.;
      if(fract(r.x*311.)<.22){float k=fract(r.y*7.+t*.22);p.y+=k*1.7;p.xz+=sin(k*5.+r.x*40.)*.16;}}
    p.xz=rot(.7+t*.06)*p.xz;p.yz=rot(.72)*p.yz;p.y-=.2;}
  else if(i==5){float c=fract(t*.15+.05),f=smoothstep(.36,.46,c)*(1.-smoothstep(.84,.95,c));
    if(r.x<.13){vec2 hw=mix(vec2(1.05,2.3),vec2(2.3,.98),f),ct=mix(vec2(0.),vec2(2.12,-1.95),f);float e=r.y*4.,k=fract(e)*2.-1.;
      p=vec3(e<1.?vec2(k,1.):e<2.?vec2(k,-1.):e<3.?vec2(1.,k):vec2(-1.,k),0.);p.xy=ct+p.xy*hw+(r.zw-.5)*.05;h=1.;}
    else{p=body;vec2 ft=vec2(0.,-2.05);p.xy=ft+rot(-1.5*f)*(p.xy-ft);p.x+=sin(t*2.+p.y)*.03;h=f;}
    p.x-=.35+1.75*f;p.y+=.75*f;}
  else if(i==6){p=hand;vec2 w=vec2(0.,-2.1);float up=smoothstep(-.4,2.2,p.y);p.z+=up*up*(.5+.5*sin(t*1.5+p.x*1.3))*1.9;
    p.xy=w+rot(sin(t*1.3)*.17)*(p.xy-w);h=smoothstep(.1,2.1,p.y);p.xz=rot(sin(t*.6)*.45)*p.xz;}
  else if(i==7){p=photo;h=step(length(p.xy-vec2(.72,1.02)),.36);p.z+=sin(p.x*1.3+t*1.2)*.14;p.xz=rot(sin(t*.55)*.55)*p.xz;p.xy=rot(-.09+sin(t*.8)*.05)*p.xy;}
  else if(i==8){float l=floor(r.x*5.),on=1.-smoothstep(.0,.9,abs(mod(t*.7,5.)-l-.5));float e=fract(r.x*5.*4.),k=r.y*2.-1.,sd=floor(e*4.);
    vec2 q=r.w<.6?(sd<1.?vec2(k,1.):sd<2.?vec2(k,-1.):sd<3.?vec2(1.,k):vec2(-1.,k)):vec2(k,fract(e*4.)*2.-1.);
    p=vec3(q.x*1.55,(l-2.)*.74+(r.z-.5)*.14,q.y*1.55);p.xz=rot(t*.25+on*.5)*p.xz;p.xz*=1.+on*.16;h=on*step(.35,r.z);p.yz=rot(.48)*p.yz;}
  else if(i==9){p=cap;float tas=step(.9,r.x);if(tas>.5){p.x+=sin(t*2.+p.y*1.4)*.12;h=1.;}p.xz=rot(sin(t*.6)*.5)*p.xz;p.y+=sin(t*1.1)*.1;}
  else{p=hello;p.y+=sin(p.x*1.5-t*2.4)*.17;p.z+=cos(p.x*1.5-t*2.4)*.4;h=clamp(p.y*.55+.5+sin(p.x*1.1-t*1.2)*.35,0.,1.);}
  return p*uOff[i].z+vec3(uOff[i].xy,0.);
}
void main(){
  float ha,hb,aa,ab;vec3 a=shape(uA,ha,aa),b=shape(uB,hb,ab);
  float m=smoothstep(r.z*.38,.62+r.z*.38,uF);
  vec3 p=mix(a,b,m);float k=uA==uB?0.:sin(m*3.14159);
  p.xz=rot(k*(r.x-.5)*3.4)*p.xz;p+=k*vec3(sin(r.y*50.+p.y*2.),cos(r.w*50.+p.x*2.),sin(r.x*60.))*.62;
  vec3 far=(r.xyz-.5)*vec3(26.,16.,14.);float o=smoothstep(r.w*.45,.55+r.w*.45,uI);o=1.-pow(1.-o,3.);
  far.xy=rot((1.-o)*2.)*far.xy;p=mix(far,p,o);
  vec2 d=p.xy-uM.xy;float l=length(d),e=exp(-l*l*2.2);p.xy+=d/(l+.001)*e*.75;p.z+=e*.9;
  vec2 s=p.xy-uK.xy;float sl=length(s),ring=exp(-pow((sl-uK.z*5.5)*1.7,2.))*exp(-uK.z*1.5);p.xy+=s/(sl+.001)*ring*.75;p.z+=ring*1.1;
  p.y+=uV*(r.x-.5)*.9;
  vH=mix(ha,hb,m);vA=(.62+.38*r.y)*mix(aa,ab,m)*uSmall;
  vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=uS*(.65+r.z*.95+vH*.25)*(9./-v.z);
}`;

export const fragmentShader = `
uniform vec3 uCa,uCb;varying float vH,vA;
void main(){float d=length(gl_PointCoord-.5),a=1.-smoothstep(.38,.5,d);if(a<.02)discard;gl_FragColor=vec4(mix(uCa,uCb,vH),a*vA);}`;
