"use client";

import { useEffect, useRef, useState } from "react";
import type Lenis from "lenis";
import { themes, type SceneId, type ThemeId } from "@/content/site";
import { Sound } from "./sound";
import { buildShapes, shapeNames, type ShapeName } from "./shapes";
import { fragmentShader, vertexShader } from "./shader";

const SCENES: SceneId[] = ["name", "orbit", "gate", "house", "road", "person", "hand", "photo", "stack", "cap", "hello"];
const SHAPE_FOR: Partial<Record<SceneId, ShapeName>> = {
  name: "position", house: "house", road: "road", person: "body", hand: "hand", photo: "photo", cap: "cap", hello: "hello",
};
// Same queries as globals.css: phones and tablets upright, phones on their side.
const UPRIGHT = "(max-width: 820px) and (min-height: 501px), (max-width: 480px)";
const SIDEWAYS = "(max-height: 500px) and (min-width: 481px) and (pointer: coarse)";
/** Upright layout only. [screen width divided by this is the widest scale, height of the shape] */
const FIT: Partial<Record<SceneId, [number, number]>> = {
  name: [9.9, 4.6], gate: [6.4, 4.1], house: [5.4, 4.3], road: [6.8, 5], person: [5.9, 5], hand: [5.4, 4.8], photo: [4.9, 4.9], stack: [5.8, 4.8], cap: [6.4, 4.2], hello: [9.9, 3.4],
};
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (a: number, b: number, v: number) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };

/**
 * Draws the particle cloud behind the page and drives every scroll effect.
 * Any element with data-scene and data-theme becomes a chapter.
 */
export function ParticleStage() {
  const host = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const control = useRef<(play: boolean) => void>(() => {});
  const audio = useRef<Sound | null>(null);
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState<boolean | null>(null);

  useEffect(() => {
    let dead = false;
    let cleanup = () => {};

    (async () => {
      const root = document.documentElement;
      const chapters = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
      if (!chapters.length || !host.current) return;
      const [T, { default: LenisClass }] = await Promise.all([import("three"), import("lenis")]);
      const font = getComputedStyle(document.body).fontFamily;
      await Promise.race([document.fonts.load(`900 100px ${font}`, "ASHIK TOMY"), new Promise((r) => setTimeout(r, 2000))]).catch(() => {});
      if (dead || !host.current) return;

      const canvas = document.createElement("canvas");
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: false }); }
      catch { return; } // No WebGL: the page keeps its plain coloured sections.
      host.current.append(canvas);
      T.ColorManagement.enabled = false;
      renderer.outputColorSpace = T.LinearSRGBColorSpace;

      const isSmall = () => matchMedia(UPRIGHT).matches;
      const count = isSmall() ? 22000 : 56000;
      const ids = chapters.map((c) => SCENES.indexOf(c.dataset.scene as SceneId));
      const looks = chapters.map((c) => themes[c.dataset.theme as ThemeId]);
      const used = new Set<ShapeName>();
      ids.forEach((i) => { const s = SHAPE_FOR[SCENES[i]]; if (s) used.add(s); });
      const { r, shapes } = buildShapes(count, used, isSmall(), font);

      const geometry = new T.BufferGeometry();
      shapeNames.forEach((k) => geometry.setAttribute(k, new T.BufferAttribute(shapes[k], 3)));
      geometry.setAttribute("r", new T.BufferAttribute(r, 4));
      const u = {
        uT: { value: 1 }, uF: { value: 0 }, uI: { value: 0 }, uS: { value: 1 }, uV: { value: 0 }, uSmall: { value: 1 },
        uA: { value: 0 }, uB: { value: 0 }, uM: { value: new T.Vector3(99, 99, 0) },
        uK: { value: new T.Vector3(0, 0, 9) },
        uOff: { value: SCENES.map(() => new T.Vector3()) }, uCa: { value: new T.Color() }, uCb: { value: new T.Color() },
      };
      const material = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, vertexShader, fragmentShader });
      const points = new T.Points(geometry, material);
      points.frustumCulled = false;
      const scene = new T.Scene(), camera = new T.PerspectiveCamera(35, 1, 0.1, 60);
      camera.position.z = 9; scene.add(points);

      let sharp = 1.75, slow = 0;
      let tops: number[] = [], vh = innerHeight, dirty = true;
      const resize = () => {
        // The stage keeps its height while a phone hides its address bar, so nothing jumps.
        vh = host.current?.clientHeight || innerHeight;
        const dpr = Math.min(devicePixelRatio, sharp), small = isSmall();
        renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, vh, false);
        camera.aspect = innerWidth / vh; camera.updateProjectionMatrix();
        u.uS.value = ((small ? 2.1 : 2.7) * dpr * vh) / 900;
        const w = 5.675 * camera.aspect, s = w * 0.245, o = u.uOff.value;
        const set = (id: SceneId, x: number, y: number, z: number) => o[SCENES.indexOf(id)].set(x, y, z);
        if (small) {
          // Fit each shape into the free space between the header and that chapter's text.
          set("orbit", 0, 0, 0.6);
          chapters.forEach((c, k) => {
            const id = SCENES[ids[k]], fit = FIT[id], text = c.querySelector<HTMLElement>(".txt, .lead, .mail, h2");
            if (!fit || !text) return;
            const top = 76, bottom = Math.max(top + 90, text.offsetTop - 14), unit = 5.675 / vh;
            set(id, 0, (vh / 2 - (top + bottom) / 2) * unit, Math.min(w / fit[0], ((bottom - top) * unit) / fit[1]));
          });
        } else {
          const z = Math.min(1, w / 9.4);
          set("name", 0, 0.25, w / 10.9); set("orbit", 0, 0, 1); set("gate", s * 1.22, 0, 0.72 * z); set("house", -s, 0, 0.98 * z);
          set("road", s * 1.08, 0.1, 0.62 * z); set("person", -s * 1.05, 0.1, 0.92 * z); set("hand", s, 0, z); set("photo", -s, 0, 0.95 * z);
          set("stack", s * 1.15, 0, 0.82 * z); set("cap", s * 1.12, 0.3, 0.72 * z); set("hello", 0, 0.6, Math.min(0.98, w / 11));
        }
        if (matchMedia(SIDEWAYS).matches) o.forEach((v, k) => { if (SCENES[k] !== "orbit") { v.z *= 0.8; v.y -= 0.35; } });
        tops = chapters.map((c) => c.getBoundingClientRect().top + scrollY);
        dirty = true;
      };

      const mixed = new T.Color(), other = new T.Color();
      const links = new Map([...document.querySelectorAll<HTMLAnchorElement>(".rail a")].map((a) => [a.hash.slice(1), a]));
      let current = -1;
      const update = () => {
        const y = scrollY, last = chapters.length - 1;
        let p = 0;
        for (let i = 1; i <= last; i++) p += clamp((y - tops[i] + vh) / vh);
        const i = Math.min(Math.floor(p), last), j = Math.min(i + 1, last), f = p - i, c = ease(0.4, 0.62, f);
        u.uA.value = ids[i]; u.uB.value = ids[j]; u.uF.value = f;
        const mix = (k: "bg" | "fg" | "a" | "b" | "glow", out: InstanceType<typeof T.Color>) => out.set(looks[i][k]).lerp(other.set(looks[j][k]), c);
        root.style.setProperty("--bg", `#${mix("bg", mixed).getHexString()}`);
        root.style.setProperty("--fg", `#${mix("fg", mixed).getHexString()}`);
        // The glow sits behind whatever the particles are drawing.
        root.style.setProperty("--glow", `#${mix("glow", mixed).getHexString()}`);
        const spot = u.uOff.value[ids[i]], next = u.uOff.value[ids[j]], m = ease(0, 1, f);
        if (glow.current) glow.current.style.transform = `translate(${(((spot.x + (next.x - spot.x) * m) / 5.675) * vh).toFixed(1)}px,${((-(spot.y + (next.y - spot.y) * m) / 5.675) * vh).toFixed(1)}px)`;
        mix("a", u.uCa.value); mix("b", u.uCb.value);
        // Behind long text on phones the cloud steps back.
        const flow = (k: number) => (isSmall() && chapters[k].classList.contains("flow") ? 1 - 0.92 * ease(0.02, 0.24, (y - tops[k]) / vh) : 1);
        u.uSmall.value = flow(i) * (1 - c) + flow(j) * c;
        const now = Math.round(p);
        chapters.forEach((el, k) => {
          const d = p - k;
          el.classList.toggle("on", d > -0.3 && d < 0.6);
          let off = d > 0.32;
          if (el.classList.contains("img")) {
            const q = ease(0, 1, (y - tops[k] - vh * 0.6) / (vh * 0.8));
            el.style.setProperty("--q", q.toFixed(4));
            off ||= q > 0.25;
          }
          el.classList.toggle("off", off);
        });
        if (now !== current) {
          if (current >= 0) audio.current?.chime(now);
          current = now;
          links.forEach((a, id) => { if (id === chapters[now].id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
        }
      };

      const settled = () => { const f = u.uF.value; return f < 0.2 ? SCENES[u.uA.value] : f > 0.85 ? SCENES[u.uB.value] : null; };
      const target = new T.Vector3(99, 99, 0);
      let tx = innerWidth / 2, ty = vh / 2, cx = tx, cy = ty;
      const move = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        tx = e.clientX; ty = e.clientY;
        target.set(((tx / innerWidth) * 2 - 1) * 2.8375 * camera.aspect, -((ty / vh) * 2 - 1) * 2.8375, 0);
        cursor.current?.classList.add("seen");
        cursor.current?.classList.toggle("hot", !!(e.target as Element).closest?.("a,button"));
      };
      const press = (e: PointerEvent) => {
        if (!moving || (e.target as Element).closest?.("a,button")) return;
        u.uK.value.set(((e.clientX / innerWidth) * 2 - 1) * 2.8375 * camera.aspect, -((e.clientY / vh) * 2 - 1) * 2.8375, 0);
        audio.current?.shock();
      };
      const scrolled = () => { dirty = true; };

      let lenis: Lenis | null = null, frame = 0, last = 0, moving = false;
      const loop = (t: number) => {
        frame = requestAnimationFrame(loop);
        if (moving) {
          const dt = Math.min(0.05, (t - last) / 1000 || 0);
          // Struggling graphics card: draw fewer pixels.
          slow = t - last > 26 ? slow + 1 : Math.max(0, slow - 1);
          if (slow > 45 && sharp > 1) { sharp = 1; slow = 0; resize(); }
          lenis?.raf(t);
          u.uT.value += dt; u.uI.value = Math.min(1, u.uI.value + dt / 2.6);
          u.uM.value.lerp(target, 0.12);
          u.uK.value.z = Math.min(9, u.uK.value.z + dt);
          audio.current?.wind(lenis?.velocity ?? 0);
          const here = settled();
          if (here) audio.current?.follow(here, u.uT.value);
          u.uV.value += ((lenis?.velocity ?? 0) * 0.018 - u.uV.value) * 0.1;
          cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
          if (cursor.current) cursor.current.style.transform = `translate(${cx}px,${cy}px)`;
        }
        last = t;
        if (moving || dirty) { dirty = false; update(); renderer.render(scene, camera); }
      };
      const setMoving = (play: boolean) => {
        moving = play;
        root.classList.toggle("motion", play);
        lenis?.destroy(); lenis = null;
        if (play) lenis = new LenisClass({ lerp: 0.09, anchors: true });
        else { u.uI.value = 1; u.uV.value = 0; u.uM.value.set(99, 99, 0); u.uK.value.z = 9; audio.current?.wind(0); }
        dirty = true;
        setPlaying(play);
      };
      control.current = setMoving;

      const seen = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { rootMargin: "-10% 0px -12% 0px" });
      document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
      const layout = new ResizeObserver(resize);
      layout.observe(document.body);
      resize();
      root.classList.add("gl");
      // The page just grew taller, so go back to the chapter the link asked for.
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
      addEventListener("resize", resize); addEventListener("scroll", scrolled, { passive: true }); addEventListener("pointermove", move); addEventListener("click", press as EventListener);
      setMoving(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      frame = requestAnimationFrame(loop);

      cleanup = () => {
        cancelAnimationFrame(frame); lenis?.destroy(); seen.disconnect(); layout.disconnect();
        removeEventListener("resize", resize); removeEventListener("scroll", scrolled); removeEventListener("pointermove", move); removeEventListener("click", press as EventListener);
        geometry.dispose(); material.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
        root.classList.remove("gl", "motion"); root.style.removeProperty("--bg"); root.style.removeProperty("--fg"); root.style.removeProperty("--glow");
      };
    })();

    return () => { dead = true; cleanup(); audio.current?.close(); audio.current = null; };
  }, []);

  return (
    <>
      <div className="stage" aria-hidden="true"><div ref={glow} className="glow" /></div>
      <div ref={host} className="stage" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div ref={cursor} className="cursor" aria-hidden="true"><b /></div>
      {playing !== null && (
        <div className="controls">
          <button type="button" title={sound ? "Sound off" : "Sound on"} onClick={async () => setSound(await (audio.current ??= new Sound()).toggle())}>
            <span className="sr">{sound ? "Sound off" : "Sound on"}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path className="solid" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
              <path d={sound ? "M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" : "M16 9.5l5 5M21 9.5l-5 5"} />
            </svg>
          </button>
          <button type="button" title={playing ? "Pause motion" : "Play motion"} onClick={() => control.current(!playing)}>
            <span className="sr">{playing ? "Pause motion" : "Play motion"}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path className="solid" d={playing ? "M7 5.5h3.5v13H7zM13.5 5.5H17v13h-3.5z" : "M8 5l11 7-11 7z"} />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
