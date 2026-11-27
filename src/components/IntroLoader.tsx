import { useProgress } from "@react-three/drei";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ScreenTransition } from "./ScreenTransition";

// Entry loading belongs to the document's initial home route. If this bundle
// was booted on an article, a later client-side return home must not replay it.
let introHasPlayed = window.location.pathname !== "/";

/** Tiempo mínimo en pantalla, para que con todo en caché no sea un parpadeo. */
const MIN_MS = 1_200;
/** Tope: con una conexión muy lenta se entra igualmente. */
const MAX_MS = 8_000;
/** Si en este tiempo el WebGL no ha pedido nada (sin GPU, por ejemplo), no se espera más. */
const IDLE_GRACE_MS = 1_500;

type Phase = "loading" | "complete" | "leaving";

/**
 * Loader de entrada: icono + firma que se escribe al ritmo de la carga real.
 * Espera a los modelos y texturas del WebGL (LoadingManager de three, vía useProgress)
 * y a las fuentes; después abre la web con la transición de puntos.
 */
export function IntroLoader() {
  const [visible, setVisible] = useState(() => !introHasPlayed);
  const [open, setOpen] = useState(true);
  const [phase, setPhase] = useState<Phase>("loading");
  const [shown, setShown] = useState(0);
  const [fontsReady, setFontsReady] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const { active, loaded, total } = useProgress();
  const shownRef = useRef(0);
  const reducedMotion = useRef(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Porcentaje objetivo: recursos del WebGL (90 %) + fuentes (10 %).
  const idle = total === 0 && elapsed >= IDLE_GRACE_MS;
  const assets = total > 0 ? loaded / total : idle ? 1 : 0;
  const target = Math.min(100, assets * 90 + (fontsReady ? 10 : 0));
  const loadedAll = fontsReady && ((total > 0 && loaded >= total && !active) || idle);
  const ready = (loadedAll && elapsed >= MIN_MS) || elapsed >= MAX_MS;

  // Sustituye al loader estático de index.html en el mismo fotograma.
  useLayoutEffect(() => {
    document.querySelector(".boot-loader")?.remove();
  }, []);

  useEffect(() => {
    if (!visible) return;
    introHasPlayed = true;
    document.documentElement.classList.add("intro-active");
    document.fonts.ready.then(() => setFontsReady(true));
    const start = performance.now();
    const clock = window.setInterval(() => setElapsed(performance.now() - start), 100);
    return () => {
      window.clearInterval(clock);
      document.documentElement.classList.remove("intro-active", "intro-ui-ready");
    };
  }, [visible]);

  // El contador y la firma persiguen el objetivo con suavidad (nunca retroceden).
  useEffect(() => {
    if (!visible) return;
    const goal = ready ? 100 : Math.min(target, 99);
    // En una pestaña en segundo plano no hay requestAnimationFrame: se salta la animación.
    if (document.hidden || reducedMotion.current) {
      shownRef.current = Math.max(shownRef.current, goal);
      setShown(shownRef.current);
      return;
    }
    let frame = 0;
    const tick = () => {
      const current = shownRef.current;
      const next = reducedMotion.current ? goal : current + (goal - current) * 0.12;
      shownRef.current = Math.abs(goal - next) < 0.2 ? goal : Math.max(current, next);
      setShown(shownRef.current);
      if (shownRef.current < goal) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, target, ready]);

  // Firma completa → guiño del icono → se abre la web.
  useEffect(() => {
    if (visible && phase === "loading" && ready && shown >= 100) setPhase("complete");
  }, [visible, phase, ready, shown]);

  useEffect(() => {
    if (phase !== "complete") return;
    const timer = window.setTimeout(() => {
      setPhase("leaving");
      setOpen(false);
      document.documentElement.classList.add("intro-ui-ready");
    }, reducedMotion.current ? 150 : 520);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (!visible) return null;
  const percent = Math.round(shown);
  return (
    <>
      <ScreenTransition
        className="intro-transition"
        open={open}
        dark
        initialProgress={1}
        onComplete={(isOpen) => {
          if (!isOpen) setVisible(false);
        }}
      />
      {/* Fondo sólido mientras carga: el canvas de la transición tarda un instante en pintar.
          Al salir se quita y la transición (que en ese momento cubre toda la pantalla) abre la web. */}
      {phase !== "leaving" && <div className="intro-backdrop" aria-hidden="true" />}
      <div
        className={`intro-loader is-${phase}`}
        role="progressbar"
        aria-label="Loading site"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <img className="intro-loader-icon" src="/cheli-studio-logo.svg" alt="" width="72" height="72" />
        <span
          className="intro-loader-signature"
          role="img"
          aria-label="Cheli"
          style={{ "--reveal": `${shown}%` } as React.CSSProperties}
        />
        <span className="intro-loader-count" aria-hidden="true">{String(percent).padStart(3, "0")}%</span>
      </div>
    </>
  );
}
