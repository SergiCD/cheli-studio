import { lazy, Suspense, useEffect, useState } from "react";
import { SiteChrome } from "./components/SiteChrome";
import { siteContent } from "./data/site";
import { HomePage } from "./pages/HomePage";
import { ScreenTransition } from "./components/ScreenTransition";
import { introHasPlayed } from "./components/IntroLoader";

/** The list is the front door; the immersive 3D version lives at /3d. */
export const IMMERSIVE_PATH = "/3d";

// Las anclas pertenecen al contenedor de scroll de cada vista, no al de window.
function scrollToHomeSection(hash: string) {
  const scroller = document.querySelector<HTMLElement>(".home-scroller, .list-page");
  const target = document.getElementById(hash.slice(1));
  if (scroller && (target || !hash)) scroller.scrollTo({ top: target?.offsetTop ?? 0, behavior: "smooth" });
}

function normalizePath(pathname: string) {
  const normalized = pathname.replace(/\/+$/, "");
  return normalized || "/";
}

// The list and /unlock are code-split; the 3D page stays in the main bundle
// (lazy-loading it left the intro stuck behind a Suspense boundary).
const ListPage = lazy(() => import("./pages/ListPage").then((module) => ({ default: module.ListPage })));
const UnlockPage = lazy(() => import("./pages/UnlockPage").then((module) => ({ default: module.UnlockPage })));

export function App() {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));
  const [routeTransition, setRouteTransition] = useState<{
    phase: "idle" | "cover" | "hold" | "reveal";
    href: string | null;
  }>({ phase: "idle", href: null });
  const [themeMode, setThemeMode] = useState<"auto" | "light" | "dark">(() => {
    // Light is the default look; a v2 key resets visitors who had "auto" stored before.
    const saved = window.localStorage.getItem("cheli-theme-v2");
    return saved === "light" || saved === "dark" || saved === "auto" ? saved : "light";
  });
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const dark = themeMode === "dark" || (themeMode === "auto" && systemDark);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.requestAnimationFrame(() => scrollToHomeSection(window.location.hash));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.classList.toggle("light", !dark);
    window.localStorage.setItem("cheli-theme-v2", themeMode);
  }, [dark, themeMode]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;
      const key = event.key.toLowerCase();
      if (key === "l") setThemeMode("light");
      else if (key === "d") setThemeMode("dark");
      else if (key === "a") setThemeMode("auto");
      else if (key === "t" || key === "b") {
        const scroller = document.querySelector<HTMLElement>(".page-scroller");
        if (!scroller) return;
        scroller.scrollTo({ top: key === "t" ? 0 : scroller.scrollHeight, behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const applyInternalNavigation = (href: string) => {
    const url = new URL(href, window.location.href);
    const nextPath = normalizePath(url.pathname);
    window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);
    setPath(nextPath);
    if (nextPath === path) scrollToHomeSection(url.hash);
  };

  const navigate = (href: string) => {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) {
      window.location.href = href;
      return;
    }

    const nextPath = normalizePath(url.pathname);
    // The first visit to the 3D view opens with its own loader, so the dot transition would only double it.
    if (nextPath === path || (nextPath === IMMERSIVE_PATH && !introHasPlayed())) {
      applyInternalNavigation(href);
      return;
    }
    if (routeTransition.phase !== "idle") return;
    setRouteTransition({ phase: "cover", href });
  };

  const finishRouteTransition = (isOpen: boolean) => {
    if (routeTransition.phase === "cover" && isOpen && routeTransition.href) {
      setRouteTransition({ phase: "hold", href: routeTransition.href });
    } else if (routeTransition.phase === "reveal" && !isOpen) {
      setRouteTransition({ phase: "idle", href: null });
    }
  };

  useEffect(() => {
    if (routeTransition.phase !== "hold" || !routeTransition.href) return;
    const href = routeTransition.href;
    // Hold the fully covered frame briefly so the route swap never shows.
    const timer = window.setTimeout(() => {
      applyInternalNavigation(href);
      setRouteTransition({ phase: "reveal", href });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [routeTransition.phase, routeTransition.href]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => scrollToHomeSection(window.location.hash));
    return () => window.cancelAnimationFrame(frame);
  }, [path]);

  const isUnlock = path === "/unlock/2026";
  const isImmersive = path === IMMERSIVE_PATH;
  const isList = path === "/" || path === "/list";
  const isNotFound = !isImmersive && !isUnlock && !isList;

  useEffect(() => {
    document.title = isNotFound
        ? "404: This page could not be found."
        : siteContent.meta.title;
    const existingDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (isImmersive || isList || isNotFound) {
      const description = existingDescription ?? document.createElement("meta");
      description.name = "description";
      description.content = siteContent.meta.description;
      if (!existingDescription) document.head.append(description);
    } else {
      existingDescription?.remove();
    }
  }, [isImmersive, isList, isNotFound, path]);

  return (
    <div className="site-root">
      <SiteChrome
        path={path}
        dark={dark}
        themeMode={themeMode}
        showScrollIndicator={!isNotFound && !isUnlock}
        onNavigate={navigate}
        onToggleTheme={() => setThemeMode((value) => value === "auto" ? "light" : value === "light" ? "dark" : "auto")}
      />
      {isImmersive ? (
        <HomePage dark={dark} onNavigate={navigate} />
      ) : isList ? (
        <Suspense fallback={null}><ListPage onNavigate={navigate} /></Suspense>
      ) : isUnlock ? (
        <Suspense fallback={null}><UnlockPage /></Suspense>
      ) : (
        <main className="not-found">
          <div>
            <h1>404</h1>
            <div><h2>This page could not be found.</h2></div>
          </div>
        </main>
      )}
      {routeTransition.phase !== "idle" && (
        <ScreenTransition
          className="route-transition"
          open={routeTransition.phase === "cover" || routeTransition.phase === "hold"}
          dark={dark}
          initialProgress={0}
          onComplete={finishRouteTransition}
        />
      )}
    </div>
  );
}
