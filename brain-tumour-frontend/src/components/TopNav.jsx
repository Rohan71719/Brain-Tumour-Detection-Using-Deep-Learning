import { useTheme } from "../App";

// sticky top bar — only renders on mobile + tablet (desktop has Sidebar)
export function TopNav({ bp }) {
  const { isDark, toggle, t } = useTheme();
  if (bp === "desktop") return null;
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 200,
      background: isDark ? "rgba(10,10,18,0.88)" : "rgba(240,239,248,0.88)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderBottom: `0.5px solid ${t.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 20px", height: 54,
    }}>
      <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, fontWeight: 500, letterSpacing: "-0.3px", color: t.text }}>
        NeuroScan
      </span>
      {/* pill toggle — translateX 18px when dark, 0 when light */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 11, color: t.textMuted }}>{isDark ? "Dark" : "Light"}</span>
        <div onClick={toggle} style={{ width: 44, height: 26, borderRadius: 50, background: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)", border: `0.5px solid ${t.borderStrong}`, position: "relative", cursor: "pointer" }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "linear-gradient(145deg,#A99EFF,#7C6EF5)", position: "absolute", top: 2, left: 3, transform: isDark ? "translateX(18px)" : "none", transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)", boxShadow: "0 2px 6px rgba(100,80,255,0.5)" }} />
        </div>
      </div>
    </nav>
  );
}