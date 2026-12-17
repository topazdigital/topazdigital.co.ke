import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

/** Thin loading bar at the top of the page when you move between pages. */
export default function RouteProgress() {
  const { pathname, search } = useLocation();
  const [phase, setPhase] = useState<"idle" | "run" | "done">("idle");
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setPhase("run");
    const t1 = setTimeout(() => setPhase("done"), 320);
    const t2 = setTimeout(() => setPhase("idle"), 760);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname, search]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] transition-opacity duration-300 ${
        phase === "idle" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div
        className={`h-full bg-gradient-to-r from-brand-600 via-brand-400 to-topaz-500 shadow-[0_0_10px_rgba(36,87,230,0.7)] ${
          phase === "run" ? "w-[78%] duration-300 ease-out" : phase === "done" ? "w-full duration-200 ease-in" : "w-0 duration-0"
        }`}
      />
    </div>
  );
}
