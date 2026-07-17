import { useTheme } from "../App";
import { TABS } from "../constants/tabs";

// fixed bottom nav — only on mobile + tablet
// env(safe-area-inset-bottom) handles iPhone home indicator
export function BottomTabBar({ page, setPage, bp }) {
  const { isDark, t } = useTheme();
  if (bp === "desktop") return null;
  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 200,
      background: isDark ? "rgba(10,10,18,0.92)" : "rgba(240,239,248,0.94)",
      backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)",
      borderTop: `0.5px solid ${t.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-around",
      padding: "8px 0 max(20px, env(safe-area-inset-bottom))",
    }}>
      {TABS.map(tab => (
        <div key={tab.id} onClick={() => setPage(tab.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 12px", cursor: "pointer", minWidth: 52 }}>
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke={page === tab.id ? t.accent : t.textMuted} strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
          </svg>
          <span style={{ fontSize: 10, fontWeight: 500, color: page === tab.id ? t.accent : t.textMuted }}>{tab.label}</span>
          {/* active dot */}
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: t.accent, opacity: page === tab.id ? 1 : 0, transition: "opacity 0.2s" }} />
        </div>
      ))}
    </div>
  );
}