import { useTheme } from "../App";
import { GBtn } from "../components/GBtn";
import { Card } from "../components/Card";
import { PageWrap } from "../components/PageWrap";
import { CLS } from "../constants/cls";

export function HomePage({ setPage, bp }) {
  const { t } = useTheme();
  const isDesktop = bp === "desktop";
  const isTablet  = bp === "tablet";
  const titleSize = isDesktop ? 56 : isTablet ? 46 : 38;

  return (
    <PageWrap bp={bp}>
      <div style={{ marginBottom: 28, paddingTop: isDesktop ? 8 : 4 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(139,122,245,0.12)", color: "#A99EFF", padding: "3px 10px", borderRadius: 20, fontSize: 11, marginBottom: 14 }}>
          <span>●</span> AI-Powered · Deep Learning
        </div>
        <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: titleSize, fontWeight: 300, lineHeight: 1.05, letterSpacing: "-1.5px", marginBottom: 12, color: t.text }}>
          Brain Tumour<br /><em>Detection</em>
        </h1>
        <p style={{ fontSize: isDesktop ? 15 : 13, color: t.textSub, lineHeight: 1.75, maxWidth: isDesktop ? 480 : 320 }}>
          Upload an MRI scan for instant AI classification across 4 tumour categories with region mapping.
        </p>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        <GBtn size={isDesktop ? "lg" : "md"} onClick={() => setPage("scan")}>⬆ Upload MRI Scan</GBtn>
        <GBtn variant="ghost" onClick={() => setPage("atlas")}>Brain Atlas</GBtn>
        <GBtn variant="ghost" onClick={() => setPage("about")}>About</GBtn>
      </div>

      {/* stat chips */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 28 }}>
        {[["94%","Accuracy"],["7K+","Scans"],["4","Classes"]].map(([v,l]) => (
          <Card key={l} glass style={{ textAlign: "center", padding: isDesktop ? "20px 14px" : "14px 10px" }}>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 30 : 24, fontWeight: 500, color: t.accent }}>{v}</div>
            <div style={{ fontSize: 10, color: t.textMuted, marginTop: 3 }}>{l}</div>
          </Card>
        ))}
      </div>

      <p style={{ fontSize: 11, letterSpacing: "2px", color: t.textMuted, textTransform: "uppercase", marginBottom: 12 }}>Classifications</p>

      {/* 2-col on tablet+desktop, 1-col on mobile */}
      <div style={{ display: "grid", gridTemplateColumns: isDesktop || isTablet ? "repeat(2,1fr)" : "1fr", gap: 10 }}>
        {Object.entries(CLS).map(([name, cfg]) => (
          <div key={name} style={{ borderRadius: 18, padding: "16px 18px", background: cfg.soft, border: `0.5px solid ${cfg.color}40`, position: "relative", overflow: "hidden" }}>
            <span style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: "linear-gradient(135deg,rgba(255,255,255,0.06) 0%,transparent 60%)", pointerEvents: "none" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: cfg.color, boxShadow: `0 0 10px ${cfg.color}88` }} />
                <span style={{ fontSize: 15, fontWeight: 500, color: t.text }}>{name}</span>
              </div>
              <div style={{ background: `${cfg.color}30`, color: cfg.color, fontSize: 11, padding: "3px 10px", borderRadius: 20 }}>{cfg.label}</div>
            </div>
            <p style={{ fontSize: 12, color: t.textSub, marginBottom: 10, lineHeight: 1.5 }}>{cfg.loc}</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <GBtn size="sm" variant={name === "No Tumour" ? "success" : name === "Glioma" ? "danger" : name === "Meningioma" ? "warning" : "info"} onClick={() => setPage("scan")}>Scan Now</GBtn>
              <GBtn size="sm" variant="ghost" onClick={() => setPage("atlas")}>See Location</GBtn>
            </div>
          </div>
        ))}
      </div>
    </PageWrap>
  );
}