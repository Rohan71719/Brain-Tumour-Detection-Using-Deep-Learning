import { useTheme } from "../App";
import { GBtn } from "../components/GBtn";
import { Card } from "../components/Card";
import { PageWrap } from "../components/PageWrap";
import { CLS } from "../constants/cls";

export function HistoryPage({ history, clear, setPage, bp }) {
  const { t } = useTheme();
  const isDesktop = bp === "desktop";

  return (
    <PageWrap bp={bp}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 24 }}>
        <div>
          <p style={{ fontSize: 11, letterSpacing: "2px", color: t.textMuted, textTransform: "uppercase", marginBottom: 6 }}>Scan Log</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 52 : 38, fontWeight: 300, letterSpacing: "-1px", color: t.text }}>History</h1>
        </div>
        {history.length > 0 && <GBtn variant="danger" size="sm" onClick={clear}>Clear All</GBtn>}
      </div>

      {history.length === 0 ? (
        <Card style={{ textAlign: "center", padding: "60px 20px" }}>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 24, fontWeight: 300, color: t.textSub }}>No scans yet</p>
          <p style={{ fontSize: 13, color: t.textMuted, marginTop: 8, marginBottom: 20 }}>Upload an MRI to get started</p>
          <GBtn size="sm" onClick={() => setPage("scan")}>Upload MRI</GBtn>
        </Card>
      ) : (
        // 2-col on desktop, 1-col otherwise
        <div style={{ display: "grid", gridTemplateColumns: isDesktop ? "repeat(2,1fr)" : "1fr", gap: 10 }}>
          {[...history].reverse().map((h, i) => {
            const cfg = CLS[h.result.class] || { color: t.accent, soft: t.accentSoft };
            const d = new Date(h.timestamp);
            return (
              <Card key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                {h.imgUrl ? (
                  <img src={h.imgUrl} alt="scan" style={{ width: 52, height: 52, borderRadius: 12, objectFit: "cover", flexShrink: 0 }} />
                ) : (
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: cfg.soft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke={cfg.color} strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="3" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path strokeLinecap="round" d="M21 15l-5-5L5 21" />
                    </svg>
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: t.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{h.result.class}</p>
                  <p style={{ fontSize: 11, color: t.textMuted, marginTop: 2 }}>
                    {d.toLocaleDateString()} · {d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <div style={{ background: cfg.soft, color: cfg.color, borderRadius: 50, padding: "4px 12px", fontSize: 13, fontWeight: 500, flexShrink: 0 }}>
                  {Math.round((h.result.confidence ?? 0) * 100)}%
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </PageWrap>
  );
}