import { useTheme } from "../App";

// glass=true → ultra-transparent surface (used for stats/hero chips)
// glass=false (default) → solid-ish dark/light card
export function Card({ children, style = {}, glass }) {
  const { t } = useTheme();
  return (
    <div style={{
      background: glass ? t.glass : t.card,
      border: `0.5px solid ${t.border}`, borderRadius: 20,
      padding: "18px 20px",
      backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
      boxShadow: glass ? "0 1px 0 rgba(255,255,255,0.06) inset" : "none",
      ...style,
    }}>
      {children}
    </div>
  );
}