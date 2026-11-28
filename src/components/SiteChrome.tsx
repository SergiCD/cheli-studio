import { useEffect, useState } from "react";
import { ScreenTransition } from "./ScreenTransition";
import { ScrambleText } from "./ScrambleText";
import { siteContent } from "../data/site";


type SiteChromeProps = {
  path: string;
  dark: boolean;
  themeMode: "auto" | "light" | "dark";
  showScrollIndicator: boolean;
  onNavigate: (href: string) => void;
  onToggleTheme: () => void;
};

function pad(value: number, size = 2) {
  return String(value).padStart(size, "0");
}

function timeZoneOffset(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: siteContent.location.timeZone,
    timeZoneName: "shortOffset",
  }).formatToParts(date).find((part) => part.type === "timeZoneName")?.value ?? "GMT";
}

function ViewportGrid({ width, height }: { width: number; height: number }) {
  const gutter = width >= 1024 ? 56 : 16;
  const columnCount = width >= 1280 ? 3 : 2;
  const columnWidth = (width - gutter * 2) / columnCount;
  const columns = Array.from(
    { length: columnCount + 1 },
    (_, index) => Math.round(gutter + columnWidth * index) + 0.5,
  );
  const rows = [height / 3, (height * 2) / 3 + 12];
  const verticals = columns.flatMap((x) => [
    `M${x} 0V${rows[0] - 12}`,
    `M${x} ${rows[0] + 12}V${rows[1] - 12}`,
    `M${x} ${rows[1] + 12}V${height}`,
  ]).join("");
  const horizontals = rows.flatMap((y) => {
    const segments = [`M0 ${y}H${columns[0] - 12}`];
    for (let index = 0; index < columns.length - 1; index += 1) {
      segments.push(`M${columns[index] + 12} ${y}H${columns[index + 1] - 12}`);
    }
    segments.push(`M${columns.at(-1)! + 12} ${y}H${width}`);
    return segments;
  }).join("");
  const crosses = columns.flatMap((x) => rows.flatMap((y) => [
    `M${x} ${y - 6}V${y + 6}`,
    `M${x - 6} ${y}H${x + 6}`,
  ])).join("");

  return (
    <div className="viewport-grid" aria-hidden="true">
      <svg viewBox={`0 0 ${width} ${height}`} shapeRendering="crispEdges">
        <path d={verticals} stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" fill="none" />
        <path d={horizontals} stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" fill="none" />
        <path d={crosses} stroke="#FFFFFF" strokeWidth="1" fill="none" opacity="0.4" />
      </svg>
    </div>
  );
}

export function SiteChrome({ path, dark, themeMode, showScrollIndicator, onNavigate, onToggleTheme }: SiteChromeProps) {
  const [clock, setClock] = useState("--:--:--");
  const [clockOffset, setClockOffset] = useState("GMT");
  const [pointer, setPointer] = useState({ x: 1, y: 1 });
  const [hintOpen, setHintOpen] = useState(false);
  const [viewport, setViewport] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }));
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuTransitionMounted, setMenuTransitionMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrambleReady, setScrambleReady] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (!document.documentElement.classList.contains("intro-active")) {
        setScrambleReady(true);
      }
    };
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    frame = window.requestAnimationFrame(update);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const date = new Date();
      setClock(new Intl.DateTimeFormat("en-GB", {
        timeZone: siteContent.location.timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      }).format(date));
      setClockOffset(timeZoneOffset(date));
    };
    update();
    const id = window.setInterval(update, 1_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(".page-scroller");
    if (!scroller) return;
    const update = () => {
      const range = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      setScrollProgress(Math.max(0, Math.min(1, scroller.scrollTop / range)));
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    return () => scroller.removeEventListener("scroll", update);
  }, [path]);

  useEffect(() => {
    document.documentElement.classList.toggle("mobile-menu-open", menuOpen);
    return () => document.documentElement.classList.remove("mobile-menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      setPointer({ x: Math.round(event.clientX), y: Math.round(event.clientY) });
      document.documentElement.style.setProperty("--pointer-x", String(event.clientX / window.innerWidth));
      document.documentElement.style.setProperty("--pointer-y", String(event.clientY / window.innerHeight));
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  const go = (href: string) => {
    setMenuOpen(false);
    onNavigate(href);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      document.querySelector<HTMLButtonElement>(".mobile-menu")?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const toggleMenu = () => {
    if (!menuOpen) setMenuTransitionMounted(true);
    setMenuOpen((value) => !value);
  };

  const hintEvents = {
    onPointerEnter: () => setHintOpen(true),
    onPointerLeave: () => setHintOpen(false),
    onPointerDown: () => setHintOpen(false),
  };
  const immersive = path === "/3d";
  const contactHref = immersive ? "/3d#contact" : "/#contact";
  const themeLabel = `THEME[${themeMode[0].toUpperCase()}]`;
  const clockDesktop = `${clockOffset} ${siteContent.location.code} ${clock}`;
  const pointerLabel = `${pad(Math.max(1, pointer.x), 4)} X ${pad(Math.max(1, pointer.y), 4)} Y`;

  return (
    <>
      {path === "/3d" && <ViewportGrid width={viewport.width} height={viewport.height} />}
      <header className="site-chrome" aria-label="Site navigation">
        <div className="chrome-top">
          <a className="chrome-brand" href="/" onClick={(event) => navigate(event, "/")}>
            <ScrambleText text={siteContent.brand.primary} play={scrambleReady} scrambleColors={false} />
            <ScrambleText text={siteContent.brand.suffix} play={scrambleReady} scrambleColors={false} />
          </a>
          <nav className="chrome-nav" aria-label="Primary">
            <span className="chrome-clock" aria-label={`Time in ${siteContent.location.city}: ${clock}`}>{`${siteContent.location.city} ${clock}`}</span>
            {immersive && <a href="/3d#work" onClick={(event) => navigate(event, "/3d#work")}><ScrambleText text="WORK" play={scrambleReady} scrambleColors={false} /></a>}
            {immersive
              ? <a href="/" onClick={(event) => navigate(event, "/")}><ScrambleText text="LIST" play={scrambleReady} scrambleColors={false} /></a>
              : <a href="/3d" onClick={(event) => navigate(event, "/3d")}><ScrambleText text="3D VIEW" play={scrambleReady} scrambleColors={false} /></a>}
            <a href={contactHref} onClick={(event) => navigate(event, contactHref)}><ScrambleText text="CONTACT" play={scrambleReady} scrambleColors={false} /></a>
            <button type="button" aria-label={`Theme: ${themeMode}`} onClick={onToggleTheme} {...hintEvents}><ScrambleText text={themeLabel} play={scrambleReady} scrambleColors={false} /></button>
          </nav>
          <button className={`mobile-menu${menuOpen ? " is-open" : ""}`} type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={toggleMenu}>
            <span /><span /><span /><span />
          </button>
        </div>
      </header>
      {hintOpen && (
        <aside className="nav-hint-panel" aria-live="polite">
          <p><ScrambleText text="Press [L] for light mode, [D] for dark mode, [A] for auto mode, or click THEME. Your choice is saved in this browser. [T] scroll to top, [B] scroll to bottom." startDelayMs={0} letterDelayMs={10} /></p>
          <div><ScrambleText text={browserName()} startDelayMs={200} letterDelayMs={10} /><ScrambleText text={`${viewport.width} × ${viewport.height}`} startDelayMs={200} letterDelayMs={10} /></div>
        </aside>
      )}
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-menu-panel" aria-label="Mobile navigation">
          <button type="button" onClick={() => go("/")}><ScrambleText text="LIST" /></button>
          <button type="button" onClick={() => go("/3d")}><ScrambleText text="3D VIEW" startDelayMs={400} /></button>
          <button type="button" onClick={() => go(contactHref)}><ScrambleText text="CONTACT" startDelayMs={500} /></button>
          <div>
            <span>{`${siteContent.location.city} ${clock}`}</span>
            <button type="button" onClick={onToggleTheme}><ScrambleText text={themeLabel} scrambleColors={false} /></button>
          </div>
        </nav>
      )}
      {menuTransitionMounted && (
        <ScreenTransition
          className="menu-transition"
          open={menuOpen}
          dark={dark}
          onComplete={(open) => { if (!open) setMenuTransitionMounted(false); }}
        />
      )}

      {showScrollIndicator && (
        <>
          <button className="mobile-scroll-ring" type="button" aria-label="Scroll to top" onClick={() => document.querySelector<HTMLElement>(".page-scroller")?.scrollTo({ top: 0, behavior: "smooth" })}>
            <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" /><circle cx="16" cy="16" r="12" pathLength="1" style={{ strokeDashoffset: 1 - scrollProgress }} /></svg>
          </button>
        </>
      )}
    </>
  );
}

function browserName() {
  const agent = navigator.userAgent;
  if (/Edg\//.test(agent)) return "Microsoft Edge";
  if (/Chrome\//.test(agent)) return "Google Chrome";
  if (/Firefox\//.test(agent)) return "Mozilla Firefox";
  if (/Safari\//.test(agent)) return "Apple Safari";
  return "Web Browser";
}

function Globe() {
  return (
    <svg viewBox="0 0 48 24" aria-hidden="true">
      <ellipse cx="24" cy="12" rx="21" ry="10" />
      <ellipse cx="24" cy="12" rx="11" ry="10" />
      <path d="M3 12h42M24 2v20" />
    </svg>
  );
}
