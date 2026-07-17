import { useTheme } from "../App";
import { TABS } from "../constants/tabs";

// fixed left sidebar — desktop only (220px wide)
export function Sidebar({ page, setPage }) {
  const { isDark, toggle, t } = useTheme();
  return (
    <aside style={{
      position: "fixed", top: 0, left: 0, bottom: 0, width: 220, zIndex: 200,
      background: isDark ? "rgba(10,10,18,0.96)" : "rgba(240,239,248,0.96)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      borderRight: `0.5px solid ${t.border}`,
      display: "flex", flexDirection: "column", padding: "28px 16px 24px",
    }}>
      <div style={{ marginBottom: 36, paddingLeft: 8 }}>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, fontWeight: 500, letterSpacing: "-0.4px", color: t.text }}>NeuroScan</div>
        <div style={{ fontSize: 10, color: t.textMuted, marginTop: 2, letterSpacing: "1.5px", textTransform: "uppercase" }}>AI Brain Analysis</div>
      </div>

      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
        {TABS.map(tab => {
          const active = page === tab.id;
          return (
            <div key={tab.id} onClick={() => setPage(tab.id)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
              borderRadius: 12, cursor: "pointer",
              background: active ? t.accentSoft : "transparent",
              border: `0.5px solid ${active ? t.accent + "44" : "transparent"}`,
              transition: "background 0.18s,border-color 0.18s",
            }}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke={active ? t.accent : t.textMuted} strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
              </svg>
              <span style={{ fontSize: 14, fontWeight: active ? 500 : 400, color: active ? t.accent : t.textSub }}>{tab.label}</span>
              {active && <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: t.accent }} />}
            </div>
          );
        })}
      </nav>

      {/* theme toggle at bottom of sidebar */}
      <div style={{ borderTop: `0.5px solid ${t.border}`, paddingTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between", paddingLeft: 4 }}>
        <span style={{ fontSize: 12, color: t.textMuted }}>{isDark ? "Dark mode" : "Light mode"}</span>
        <div onClick={toggle} style={{ width: 44, height: 26, borderRadius: 50, background: isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)", border: `0.5px solid ${t.borderStrong}`, position: "relative", cursor: "pointer", flexShrink: 0 }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "linear-gradient(145deg,#A99EFF,#7C6EF5)", position: "absolute", top: 2, left: 3, transform: isDark ? "translateX(18px)" : "none", transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)", boxShadow: "0 2px 6px rgba(100,80,255,0.5)" }} />
        </div>
      </div>
    </aside>
  );
}