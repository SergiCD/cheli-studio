import { useEffect, useRef, useState } from "react";
import { ReactLenis } from "lenis/react";
import { WebGLBackground } from "../components/WebGLBackground";
import { IntroLoader } from "../components/IntroLoader";
import { additionalProjects, appProjects, webProjects } from "../data/projects";
import { siteContent } from "../data/site";
import { ScrambleText } from "../components/ScrambleText";



type HomePageProps = {
  dark: boolean;
  onNavigate: (href: string) => void;
};

// Keeps the plain backdrop over the fluid hero while the work chapters are on screen.
function useWorkPhase() {
  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(".home-scroller");
    if (!scroller) return;
    const update = () => {
      const viewportHeight = Math.max(1, scroller.clientHeight);
      const contact = document.querySelector<HTMLElement>("#contact");
      const contactTop = contact?.offsetTop ?? Number.POSITIVE_INFINITY;
      const inWork = scroller.scrollTop > viewportHeight * 1.05 && scroller.scrollTop < contactTop - viewportHeight * 0.5;
      document.documentElement.classList.toggle("work-phase", inWork);
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.documentElement.classList.remove("work-phase");
    };
  }, []);
}

/** Etiqueta que, al pasar el ratón por la tarjeta, deja paso al stack escrito palabra a palabra. */
function StackSwap({ label, stack }: { label: string; stack: readonly string[] }) {
  return (
    <span className="stack-swap">
      <span className="stack-swap-label" aria-hidden="true">{label}</span>
      <span className="stack-swap-stack">
        <span className="visually-hidden">{label}. Built with </span>
        {stack.map((tech, index) => (
          <span className="stack-swap-item" key={tech} style={{ "--i": index } as React.CSSProperties}>{tech}</span>
        ))}
      </span>
    </span>
  );
}

function Principles() {
  return (
    <section className="principles-section grid-lines" id="principles" aria-labelledby="principles-title">
      <header className="work-chapter">
        <h2 id="principles-title">HOW I<br />WORK</h2>
        <p>{siteContent.chapters.principles}</p>
      </header>
      <ol className="principles-list">
        {siteContent.principles.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <div className="principle-body">
              <p>{item.body}</p>
              <a href={item.href} target="_blank" rel="noreferrer">{item.example} <span aria-hidden="true">↗</span></a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Signature() {
  const signatureRef = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const signature = signatureRef.current;
    const root = document.querySelector<HTMLElement>(".home-scroller");
    if (!signature) return;
    const observer = new IntersectionObserver(([entry]) => {
      setDrawing(Boolean(entry?.isIntersecting));
    }, { root, threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    observer.observe(signature);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="signature" ref={signatureRef}>
      <span
        className={`signature-art${drawing ? " is-drawing" : ""}`}
        aria-hidden="true"
        style={{
          maskImage: `url("${siteContent.media.signature}")`,
          WebkitMaskImage: `url("${siteContent.media.signature}")`,
        }}
      />
      <div className="about-image-target">
        <img src={siteContent.media.portrait} alt={siteContent.media.portraitAlt} />
      </div>
    </div>
  );
}

export function HomePage({ dark, onNavigate }: HomePageProps) {
  useWorkPhase();
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("/") || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <ReactLenis
      className="page-scroller home-scroller"
      options={{ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true }}
    >
      <IntroLoader />
      <div className="home-background" aria-hidden="true" />
      <WebGLBackground dark={dark} />

      <main className="home-content">
        <section className="home-hero grid-lines">
          <div className="hero-kicker">{siteContent.hero.kicker[0]}<br />{siteContent.hero.kicker[1]}</div>
          <p className="hero-principle">{siteContent.hero.principle}</p>
          <p className="hero-bio">{siteContent.hero.bioBeforePrivate} <a className="redacted" aria-label={siteContent.hero.privateLabel} href="/unlock/2026?return=%2F3d" onClick={(event) => navigate(event, "/unlock/2026?return=%2F3d")}>■■■■■■</a>. {siteContent.hero.bioAfterPrivate}</p>
          <h1>{siteContent.hero.headline[0]}<br />{" "}{siteContent.hero.headline[1]}<br />{" "}{siteContent.hero.headline[2]}</h1>
        </section>

        <section className="home-about grid-lines">
          <Signature />
          <div className="about-copy">
            {siteContent.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className="work-section grid-lines" id="work" aria-labelledby="web-work-title">
          <header className="work-chapter">
            <h2 id="web-work-title">SELECTED<br />WORK</h2>
            <p>{siteContent.chapters.web}</p>
          </header>

          <div className="work-grid">
            {webProjects.map((item) => (
              <a
                className="work-card"
                href={item.href}
                key={item.title}
                onClick={(event) => navigate(event, item.href)}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <div className={`work-image work-image--${item.fit}`}>
                  <img src={item.image} alt={item.imageAlt} />
                </div>
                <div className="work-meta">
                  <span>{item.title}</span>
                  <StackSwap label={`${item.kind} · ${item.year}`} stack={item.stack} />
                </div>
              </a>
            ))}
          </div>

          <ol className="work-index" aria-label="More projects">
            {additionalProjects.map((item) => (
              <li key={item.title}>
                <a
                  className="work-index-row"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    "--project-accent": item.accent,
                    "--project-ink": item.ink,
                  } as React.CSSProperties}
                >
                  <span className="work-index-title">{item.displayTitle}</span>
                  <span className="work-index-kind">{item.kind}</span>
                  <span className="work-index-year">{item.year} <span aria-hidden="true">↗</span></span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="apps-section grid-lines" id="apps" aria-labelledby="apps-title">
          <header className="work-chapter">
            <h2 id="apps-title">APPS &amp;<br />EXPERIMENTS</h2>
            <p>{siteContent.chapters.development}</p>
          </header>

          <div className="apps-grid">
            {appProjects.map((item) => (
              <a className="app-card" href={item.href} key={item.title} target="_blank" rel="noreferrer">
                <div className="app-stage">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" />
                </div>
                <div className="app-body">
                  <div className="app-top">
                    <span>{item.kind}{"status" in item && <span className="app-status">{item.status}</span>}</span>
                    <StackSwap label={item.year} stack={item.stack} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="app-button">{"cta" in item ? item.cta : "Open app"} <span aria-hidden="true">↗</span></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <Principles />

        <section className="contact-section grid-lines" id="contact">
          <div className="contact-copy">
            <div><ScrambleText text={siteContent.contact.headline[0]} /></div>
            <div><ScrambleText text={siteContent.contact.headline[1]} /></div>
            <div><ScrambleText text={siteContent.contact.headline[2]} reverse /></div>
          </div>
          <footer className="home-footer">
            <span><ScrambleText text={siteContent.contact.locationLabel} /></span>
            <div>{siteContent.contact.socials.map((social) => <a href={social.href} target="_blank" rel="noreferrer" key={social.label}><ScrambleText text={social.label} /></a>)}</div>
          </footer>
        </section>
      </main>
    </ReactLenis>
  );
}
