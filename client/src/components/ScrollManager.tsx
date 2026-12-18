import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Page scroll logic:
 * - Opening a new page always starts at the top (or at the #section when the link has a hash).
 * - Going back or forward restores the scroll position you left on that page.
 * All jumps are instant so smooth scrolling never makes a page open at the footer.
 */

const STORAGE_KEY = "topaz_scroll_positions";

const positions = new Map<string, number>();
let loaded = false;

function loadPositions() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw) as Record<string, number>;
    Object.keys(data).forEach((k) => positions.set(k, data[k]));
  } catch {
    // storage may be blocked
  }
}

function savePositions() {
  try {
    const data: Record<string, number> = {};
    positions.forEach((v, k) => {
      data[k] = v;
    });
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }
}

function jumpTo(top: number) {
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" as ScrollBehavior });
  root.style.scrollBehavior = prev;
}

/** Restore a saved position, retrying while lazy content (lists, images) grows the page. */
function restorePosition(top: number) {
  const started = performance.now();
  const attempt = () => {
    jumpTo(top);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const reached = Math.abs(window.scrollY - Math.min(top, Math.max(0, max))) < 2;
    if (reached || performance.now() - started > 1200) return;
    requestAnimationFrame(attempt);
  };
  attempt();
}

export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const { pathname, search, hash, key } = location;
  const keyRef = useRef(key);

  useEffect(() => {
    loadPositions();
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        positions.set(keyRef.current, window.scrollY);
        savePositions();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Run before paint so a new page never shows the old scroll position.
  useLayoutEffect(() => {
    loadPositions();

    // Remember where we were on the page we are leaving.
    const prevKey = keyRef.current;
    if (prevKey && prevKey !== key) {
      positions.set(prevKey, window.scrollY);
      savePositions();
    }
    keyRef.current = key;

    // Links with a #section go to that section.
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" });
        return;
      }
    }

    // Back and forward: return to where the user was.
    if (navigationType === "POP" && key) {
      const saved = positions.get(key);
      if (saved !== undefined) {
        restorePosition(saved);
        return;
      }
    }

    // New page: start at the top.
    jumpTo(0);
  }, [pathname, search, hash, key, navigationType]);

  // Hash links to a section on the current page.
  useEffect(() => {
    if (!hash || navigationType === "POP") return;
    const id = decodeURIComponent(hash.slice(1));
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [hash, pathname, navigationType]);

  return null;
}
