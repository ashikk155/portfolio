import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { profile, themes, type SceneId, type ThemeId } from "@/content/site";

/** Text whose letters spring up one by one. Screen readers get the plain string. */
export function Letters({ children }: { children: string }) {
  const words = children.split(" ");
  const starts = words.map((_, i) => words.slice(0, i).join("").length);
  return (
    <>
      <span className="sr">{children}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i}>
            <span className="w">
              {[...w].map((c, k) => (
                <span key={k} className="l" style={{ "--n": starts[i] + k } as CSSProperties}>{c}</span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

export function Chapter({ id, scene, theme, className = "", children }: { id: string; scene: SceneId; theme: ThemeId; className?: string; children: ReactNode }) {
  const t = themes[theme];
  return (
    <section id={id} data-scene={scene} data-theme={theme} className={className} style={{ "--c": t.fg, "--b": t.bg } as CSSProperties}>
      {children}
    </section>
  );
}

export function SiteHeader({ home = false }: { home?: boolean }) {
  const to = (hash: string) => (home ? hash : `/${hash}`);
  return (
    <header>
      <a className="skip" href="#main">Skip to content</a>
      <Link href={home ? "#top" : "/"}>{profile.name}</Link>
      <nav aria-label="Main">
        <Link className="wide" href={to("#experience")}>Experience</Link>
        <Link className="wide" href={to("#apds")}>Work</Link>
        <Link className="wide" href={to("#skills")}>Skills</Link>
        <Link href={to("#contact")}>Contact</Link>
        <a href={profile.resume} target="_blank" rel="noreferrer">Résumé</a>
      </nav>
    </header>
  );
}
