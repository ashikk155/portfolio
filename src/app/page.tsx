import Image from "next/image";
import Link from "next/link";
import { ParticleStage } from "@/components/ParticleStage";
import { Chapter, Letters, SiteHeader } from "@/components/ui";
import { certifications, education, experience, leadership, profile, projects, skills } from "@/content/site";

const rail = [
  ["top", "Start"], ["experience", "Experience"], ...projects.map((p) => [p.id, p.nav]),
  ["skills", "Skills"], ["about", "Education"], ["contact", "Contact"],
];

// Tells search engines that this site is about a person, and links the matching profiles.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.url,
  jobTitle: "Software Development Intern",
  worksFor: { "@type": "Organization", name: "HealthEdge" },
  affiliation: { "@type": "CollegeOrUniversity", name: "CHRIST University, Bengaluru" },
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <ParticleStage />
      <SiteHeader home />
      <nav className="rail" aria-label="Chapters">
        {rail.map(([id, label]) => <a key={id} href={`#${id}`}><span>{label}</span></a>)}
      </nav>

      <main id="main">
        <Chapter id="top" scene="name" theme="night" className="intro">
          <div className="pin">
            <h1>{profile.name}</h1>
            <div className="lead">
              <p className="big">{profile.line}</p>
              <p>{profile.now}</p>
            </div>
            <a className="go" href="#experience">Scroll <i /></a>
          </div>
        </Chapter>

        <Chapter id="experience" scene="orbit" theme="orbit" className="flow jobs">
          <h2><Letters>Where I work</Letters></h2>
          <ol>
            {experience.map((job) => (
              <li key={job.company} className="reveal">
                <h3>{job.company}</h3>
                <div>
                  <p className="role">{job.role}</p>
                  <p>{job.dates}{job.current && <strong className="now">Working here now</strong>}</p>
                  <p>{job.text}</p>
                  <p>{job.tools}</p>
                </div>
              </li>
            ))}
          </ol>
        </Chapter>

        {projects.map((p, i) => (
          <Chapter key={p.id} id={p.id} scene={p.scene} theme={p.theme} className={`${p.image ? "img" : ""} ${i % 2 ? "right" : ""}`}>
            <div className="pin">
              <div className="txt">
                <h2><Letters>{p.title}</Letters></h2>
                {p.text.map((t) => <p key={t}>{t}</p>)}
                <p>{p.tools}. {p.year}.</p>
                {p.href && <p><Link className="button" href={p.href}>Read the case study</Link></p>}
              </div>
              {p.image && (
                <figure>
                  <Image src={p.image.src} width={p.image.width} height={p.image.height} alt={p.image.alt} sizes="(max-width: 820px) 180vw, 80vw" />
                  <figcaption>{p.image.caption}</figcaption>
                </figure>
              )}
            </div>
          </Chapter>
        ))}

        <Chapter id="skills" scene="stack" theme="cobalt" className="flow">
          <h2><Letters>What I work with</Letters></h2>
          <dl className="half">
            {skills.map((s) => (
              <div key={s.group} className="reveal"><dt>{s.group}</dt><dd>{s.items}</dd></div>
            ))}
          </dl>
        </Chapter>

        <Chapter id="about" scene="cap" theme="cream" className="flow">
          <h2><Letters>Study and leading teams</Letters></h2>
          <div className="half">
            {[...education, ...leadership].map((e) => (
              <div key={e.title} className="reveal entry"><h3>{e.title}</h3><p>{e.text}</p><p>{e.dates}</p></div>
            ))}
            <div className="reveal entry">
              <h3>Certifications</h3>
              <ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </Chapter>

        <Chapter id="contact" scene="hello" theme="end" className="contact">
          <div className="pin">
            <h2 className="sr">Contact</h2>
            <div>
              <a className="mail" href={`mailto:${profile.email}`}>{profile.email.split("@")[0]}<wbr />@gmail.com</a>
              <div className="links">
                <a href={profile.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
                <a href={profile.github}>GitHub</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </div>
            </div>
          </div>
        </Chapter>
      </main>
    </>
  );
}
