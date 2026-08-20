"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

type Phase = "loading" | "fading" | "done";

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    const MIN_DISPLAY = 3000;
    const start = Date.now();
    let fadeTimer: ReturnType<typeof setTimeout> | null = null;
    let doneTimer: ReturnType<typeof setTimeout> | null = null;

    const beginFade = () => {
      if (fadeTimer) return;
      const wait = Math.max(0, MIN_DISPLAY - (Date.now() - start));
      fadeTimer = setTimeout(() => {
        setPhase((p) => (p === "loading" ? "fading" : p));
        doneTimer = setTimeout(() => setPhase("done"), 650);
      }, wait);
    };

    const backup = setTimeout(beginFade, 4000);
    if (document.readyState === "complete") {
      beginFade();
    } else {
      window.addEventListener("load", beginFade);
    }
    return () => {
      window.removeEventListener("load", beginFade);
      clearTimeout(backup);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader${phase === "fading" ? " preloader--hidden" : ""}`}
      aria-hidden="true"
    >
      <div className="preloader-bike">
        <Loader />
        <p className="preloader-credit">Made By KpolitX Team.</p>
      </div>
    </div>
  );
}