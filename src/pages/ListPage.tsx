import { useEffect, useRef, useState } from "react";
import { additionalProjects, appProjects, listFeatured, listHidden, webProjects } from "../data/projects";
import { siteContent } from "../data/site";
import { BackgroundList, LanguageList, SkillGrid, VaultRow } from "../components/ListProfile";
import "../styles/list.css";

type Row = {
  title: string;
  href: string;
  kind: string;
  year: string;
  stack: readonly string[];
  status?: string;
  // Either a screenshot or, for index projects without one, a colour card with the name.
  image?: string;
  accent?: string;
  ink?: string;
};

const allRows: Row[] = [
  ...webProjects.map((item) => ({ ...item })),
  ...appProjects.map((item) => ({ ...item })),
  ...additionalProjects.map((item) => ({ ...item, stack: item.tags })),
].filter((row) => !listHidden.includes(row.title));
const featuredRows = listFeatured.flatMap((title) => allRows.filter((row) => row.title === title));
// Newest first, so the older side projects sit at the bottom.
const moreRows = allRows.filter((row) => !listFeatured.includes(row.title)).sort((a, b) => Number(b.year) - Number(a.year));

/**
 * The quiet version of the portfolio: every project as a line of text,
 * no WebGL and no intro. Reads the same data as the home page.
 */
export function ListPage({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [preview, setPreview] = useState<Row | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const asideRef = useRef<HTMLDivElement>(null);

  // The CSS needs the column's height to keep it sticky without ever cutting off its bottom.
  useEffect(() => {
    const aside = asideRef.current;
    if (!aside) return;
    const observer = new ResizeObserver(() => aside.style.setProperty("--aside-height", `${aside.offsetHeight}px`));
    observer.observe(aside);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Near the right edge the preview flips to the left of the pointer so it stays on screen.
        const x = event.clientX > window.innerWidth - 340 ? event.clientX - 312 : event.clientX + 32;
        previewRef.current?.style.setProperty("transform", `translate3d(${x}px, ${event.clientY - 105}px, 0)`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const toHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate("/3d");
  };

  const list = (id: string, title: string, rows: Row[], compact = false) => (
    <section className={`list-group list-projects${compact ? " is-compact" : ""}`} aria-labelledby={`list-${id}`}>
      <h2 id={`list-${id}`}>{title}<span>{rows.length}</span></h2>
      <ul>
        {rows.map((row) => (
          <li key={row.title}>
            <a
              href={row.href}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={() => setPreview(row)}
              onPointerLeave={() => setPreview(null)}
              onFocus={() => setPreview(null)}
            >
              <span className="list-title">
                {row.title}
                {row.status && <span className="list-status">{row.status}</span>}
              </span>
              <span className="list-kind">{row.kind}</span>
              <span className="list-stack">{row.stack.join(", ")}</span>
              <span className="list-year">{row.year}<span aria-hidden="true"> ↗</span></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <main className="page-scroller list-page" data-page="list">
      <div className="list-inner">
        <header className="list-intro">
          <h1>{siteContent.owner.fullName}</h1>
          <div className="list-bio">
            {siteContent.list.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <a className="list-switch" href="/3d" onClick={toHome}>{siteContent.list.switchLabel} <span aria-hidden="true">→</span></a>
        </header>

        <div className="list-body">
          <div className="list-aside" ref={asideRef}>
            <VaultRow />
            <SkillGrid />
            <LanguageList />
          </div>
          <div className="list-main">
            {list("selected", "Selected work", featuredRows)}
            {list("more", "More projects", moreRows, true)}
            <BackgroundList />
          </div>
        </div>

        <footer className="list-footer" id="contact">
          <span>{siteContent.contact.locationLabel}</span>
          <span className="list-socials">
            {siteContent.contact.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>
            ))}
          </span>
        </footer>
      </div>

      <div className={`list-preview${preview ? " is-on" : ""}`} ref={previewRef} aria-hidden="true">
        {preview?.image ? (
          <img src={preview.image} alt="" />
        ) : preview ? (
          <div className="list-preview-card" style={{ background: preview.accent, color: preview.ink }}>{preview.title}</div>
        ) : null}
      </div>
    </main>
  );
}
