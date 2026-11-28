import { useEffect, useRef, useState } from "react";
import { additionalProjects, appProjects, webProjects } from "../data/projects";
import { siteContent } from "../data/site";
import "../styles/list.css";

type Row = {
  title: string;
  href: string;
  kind: string;
  year: string;
  stack: readonly string[];
  // Either a screenshot or, for index projects without one, a colour card with the name.
  image?: string;
  accent?: string;
  ink?: string;
};

const webRows: Row[] = [
  ...webProjects.map((item) => ({ ...item })),
  ...additionalProjects.map((item) => ({ ...item, stack: item.tags })),
];
const codeRows: Row[] = appProjects.map((item) => ({ ...item }));

/**
 * The quiet version of the portfolio: every project as a line of text,
 * no WebGL and no intro. Reads the same data as the home page.
 */
export function ListPage({ onNavigate }: { onNavigate: (href: string) => void }) {
  const [preview, setPreview] = useState<Row | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        previewRef.current?.style.setProperty("transform", `translate3d(${event.clientX + 32}px, ${event.clientY - 105}px, 0)`);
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
    onNavigate("/");
  };

  const list = (title: string, rows: Row[]) => (
    <section className="list-group" aria-labelledby={`list-${title}`}>
      <h2 id={`list-${title}`}>{title}<span>{rows.length}</span></h2>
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
              <span className="list-title">{row.title}</span>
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
          <p>
            Web designer and developer in {siteContent.location.city}. I design websites from the brand up
            and build them myself. Here is everything, in one list.
          </p>
          <a className="list-switch" href="/" onClick={toHome}>See the immersive version <span aria-hidden="true">→</span></a>
        </header>

        {list("Web design", webRows)}
        {list("Creative code", codeRows)}

        <footer className="list-footer">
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
