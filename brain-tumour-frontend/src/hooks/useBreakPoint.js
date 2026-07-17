import { useState, useEffect } from "react";

// fires on every resize, returns "mobile" | "tablet" | "desktop"
export function useBreakpoint() {
  const get = () => {
    const w = typeof window !== "undefined" ? window.innerWidth : 1024;
    return w <= 600 ? "mobile" : w <= 1024 ? "tablet" : "desktop";
  };
  const [bp, setBp] = useState(get);
  useEffect(() => {
    const fn = () => setBp(get());
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);
  return bp;
}