import { useTheme } from "../App";

// glass-morphism button
// variant → primary | ghost | danger | success | warning | info
// size    → sm | md | lg
// scale(0.96) on mousedown gives tactile press feel without CSS :active lag
export function GBtn({ children, onClick, variant = "primary", size = "md", disabled, style = {} }) {
  const { isDark } = useTheme();

  const V = {
    primary: { bg: "linear-gradient(145deg,rgba(139,119,245,0.75),rgba(90,65,210,0.85))", border: "rgba(160,140,255,0.4)", color: "#fff", shadow: "0 1px 0 rgba(255,255,255,0.2) inset,0 6px 20px rgba(100,80,255,0.3)" },
    ghost:   { bg: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)", border: isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)", color: isDark ? "rgba(240,238,248,0.85)" : "rgba(14,12,26,0.75)", shadow: "0 1px 0 rgba(255,255,255,0.08) inset,0 2px 8px rgba(0,0,0,0.15)" },
    danger:  { bg: "linear-gradient(145deg,rgba(220,60,60,0.7),rgba(170,30,30,0.8))",     border: "rgba(255,100,100,0.3)", color: "#fff", shadow: "0 1px 0 rgba(255,255,255,0.15) inset,0 4px 14px rgba(220,60,60,0.3)" },
    success: { bg: "linear-gradient(145deg,rgba(50,180,100,0.7),rgba(30,130,70,0.8))",    border: "rgba(80,220,120,0.3)",  color: "#fff", shadow: "0 1px 0 rgba(255,255,255,0.15) inset,0 4px 14px rgba(50,180,100,0.3)" },
    warning: { bg: "linear-gradient(145deg,rgba(220,140,20,0.7),rgba(170,100,10,0.8))",   border: "rgba(255,180,50,0.3)",  color: "#fff", shadow: "0 1px 0 rgba(255,255,255,0.15) inset,0 4px 14px rgba(220,140,20,0.3)" },
    info:    { bg: "linear-gradient(145deg,rgba(40,140,240,0.7),rgba(20,90,190,0.8))",    border: "rgba(80,170,255,0.3)",  color: "#fff", shadow: "0 1px 0 rgba(255,255,255,0.15) inset,0 4px 14px rgba(40,140,240,0.3)" },
  };
  const v = V[variant] || V.ghost;
  const P = { sm: "7px 14px", md: "10px 20px", lg: "14px 28px" };
  const F = { sm: 12, md: 13, lg: 15 };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = "scale(0.96)"; }}
      onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
        background: disabled ? "rgba(255,255,255,0.06)" : v.bg,
        border: `0.5px solid ${v.border}`, borderRadius: 50,
        padding: P[size], fontSize: F[size], fontWeight: 500,
        color: disabled ? "rgba(240,238,248,0.3)" : v.color,
        cursor: disabled ? "not-allowed" : "pointer",
        boxShadow: v.shadow,
        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
        fontFamily: "'DM Sans',sans-serif", letterSpacing: "-0.1px",
        transition: "transform 0.15s", position: "relative", overflow: "hidden",
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {/* top-left gloss sheen — pure CSS pseudo via inline span */}
      <span style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: "linear-gradient(135deg,rgba(255,255,255,0.18) 0%,transparent 60%)", pointerEvents: "none" }} />
      {children}
    </button>
  );
}