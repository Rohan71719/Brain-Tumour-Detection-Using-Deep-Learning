import { useState, useEffect } from "react";

// deferred width → starts at 0, sets real pct after 50ms
// this lets the CSS transition fire (setting width at render time skips it)
export function ProbBar({ color, pct }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setW(pct), 50);
    return () => clearTimeout(id);
  }, [pct]);
  return (
    <div style={{ height: 6, borderRadius: 6, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
      <div style={{ height: "100%", borderRadius: 6, background: color, width: `${w}%`, transition: "width 1.2s cubic-bezier(0.16,1,0.3,1)" }} />
    </div>
  );
}