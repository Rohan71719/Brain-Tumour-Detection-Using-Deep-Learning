import { useState } from "react";
import { useTheme } from "../App";
import { GBtn } from "../components/GBtn";
import { Card } from "../components/Card";
import { PageWrap } from "../components/PageWrap";

const REGIONS = {
  glioma:     { name: "Glioma Region",     color: "#E8605A", desc: "Gliomas arise in cerebral hemispheres, most commonly frontal and parietal lobes. Account for ~30% of all brain tumours.", variant: "danger"  },
  meningioma: { name: "Meningioma Region", color: "#F5A623", desc: "Grows from meninges near the brain surface, falx, and skull base. Usually slow-growing and benign.",                    variant: "warning" },
  pituitary:  { name: "Pituitary Region",  color: "#5BA8F5", desc: "Pituitary adenomas form in the sella turcica. Can affect hormone production and vision via optic chiasm pressure.",     variant: "info"    },
};

export function AtlasPage({ setPage, bp }) {
  const { t } = useTheme();
  const [selected, setSelected] = useState(null);
  const isDesktop = bp === "desktop";

  // clicking a pulsing circle toggles the info card below (or beside on desktop)
  const toggle = key => setSelected(s => s === key ? null : key);

  return (
    <PageWrap bp={bp}>
      <p style={{ fontSize: 11, letterSpacing: "2px", color: t.textMuted, textTransform: "uppercase", marginBottom: 6 }}>Interactive</p>
      <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 52 : 38, fontWeight: 300, letterSpacing: "-1px", marginBottom: 6, color: t.text }}>
        Brain <em>Atlas</em>
      </h1>
      <p style={{ fontSize: 13, color: t.textSub, marginBottom: 20 }}>Tap a region to explore tumour locations</p>

      <div style={{ display: isDesktop ? "grid" : "flex", gridTemplateColumns: isDesktop ? "1fr 1fr" : undefined, flexDirection: "column", gap: 16, alignItems: "start" }}>
        <Card style={{ padding: 20, textAlign: "center" }}>
          <svg viewBox="0 0 300 260" style={{ width: "100%", maxWidth: isDesktop ? 380 : 300 }}>
            <ellipse cx="150" cy="125" rx="118" ry="105" fill={`${t.accent}08`} stroke={`${t.accent}25`} strokeWidth="1.5" />
            <path d="M150 30 Q160 20 165 30L165 220Q160 230 150 225Q140 230 135 220L135 30Q140 20 150 30Z" fill={`${t.accent}08`} stroke={`${t.accent}15`} strokeWidth="0.8" />
            {[70,100,130,160,185].map((y,i) => (
              <path key={y} d={`M${72+i*3} ${y} Q 110 ${y-15} 150 ${y} Q 190 ${y-15} ${228-i*3} ${y}`} fill="none" stroke={`${t.accent}12`} strokeWidth="1" />
            ))}
            <text x="150" y="52"  textAnchor="middle" fontSize="9" fill={t.textMuted} fontFamily="DM Sans">Frontal Lobe</text>
            <text x="242" y="130" textAnchor="middle" fontSize="9" fill={t.textMuted} fontFamily="DM Sans" transform="rotate(90,242,130)">Parietal</text>

            {/* Glioma — left hemisphere + right hemisphere mirror */}
            <g style={{ cursor: "pointer" }} onClick={() => toggle("glioma")}>
              <circle cx="105" cy="95" r="24" fill="rgba(232,96,90,0.12)" stroke={selected === "glioma" ? "#E8605A" : "rgba(232,96,90,0.4)"} strokeWidth={selected === "glioma" ? 2 : 1.5} />
              <circle cx="105" cy="95" r="11" fill="rgba(232,96,90,0.3)"><animate attributeName="r" values="11;14;11" dur="2s" repeatCount="indefinite" /></circle>
              <circle cx="105" cy="95" r="6" fill="#E8605A" />
              <text x="105" y="132" textAnchor="middle" fontSize="9" fill="#E8605A" fontFamily="DM Sans" fontWeight="500">Glioma</text>
            </g>
            <g style={{ cursor: "pointer" }} onClick={() => toggle("glioma")}>
              <circle cx="195" cy="95" r="18" fill="rgba(232,96,90,0.08)" stroke="rgba(232,96,90,0.3)" strokeWidth="1" />
              <circle cx="195" cy="95" r="8"  fill="rgba(232,96,90,0.22)"><animate attributeName="r" values="8;10;8" dur="2s" begin="0.3s" repeatCount="indefinite" /></circle>
              <circle cx="195" cy="95" r="4"  fill="#E8605A" opacity="0.7" />
            </g>

            {/* Meningioma — outer surface, left */}
            <g style={{ cursor: "pointer" }} onClick={() => toggle("meningioma")}>
              <circle cx="56" cy="125" r="18" fill="rgba(245,166,35,0.1)"  stroke={selected === "meningioma" ? "#F5A623" : "rgba(245,166,35,0.4)"} strokeWidth={selected === "meningioma" ? 2 : 1.5} />
              <circle cx="56" cy="125" r="9"  fill="rgba(245,166,35,0.28)"><animate attributeName="r" values="9;11;9" dur="2s" begin="0.6s" repeatCount="indefinite" /></circle>
              <circle cx="56" cy="125" r="5"  fill="#F5A623" />
              <text x="56" y="155" textAnchor="middle" fontSize="8.5" fill="#F5A623" fontFamily="DM Sans" fontWeight="500">Mening.</text>
            </g>

            {/* Pituitary — base of skull */}
            <g style={{ cursor: "pointer" }} onClick={() => toggle("pituitary")}>
              <circle cx="150" cy="192" r="20" fill="rgba(91,168,245,0.1)"  stroke={selected === "pituitary" ? "#5BA8F5" : "rgba(91,168,245,0.4)"} strokeWidth={selected === "pituitary" ? 2 : 1.5} />
              <circle cx="150" cy="192" r="10" fill="rgba(91,168,245,0.28)"><animate attributeName="r" values="10;13;10" dur="2s" begin="1s" repeatCount="indefinite" /></circle>
              <circle cx="150" cy="192" r="5"  fill="#5BA8F5" />
              <text x="150" y="222" textAnchor="middle" fontSize="8.5" fill="#5BA8F5" fontFamily="DM Sans" fontWeight="500">Pituitary</text>
            </g>

            <ellipse cx="150" cy="220" rx="34" ry="17" fill={`${t.accent}05`} stroke={`${t.accent}10`} strokeWidth="1" />
            <text x="150" y="224" textAnchor="middle" fontSize="8" fill={t.textMuted} fontFamily="DM Sans">Cerebellum</text>
            <rect x="143" y="232" width="14" height="20" rx="7" fill={`${t.accent}07`} stroke={`${t.accent}10`} strokeWidth="0.8" />

            {[["#E8605A","Glioma",40],["#F5A623","Meningioma",108],["#5BA8F5","Pituitary",194]].map(([c,l,x]) => (
              <g key={l}><circle cx={x} cy="252" r="4" fill={c} /><text x={x+8} y="256" fontSize="8" fill={t.textMuted} fontFamily="DM Sans">{l}</text></g>
            ))}
          </svg>
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* selected region detail card */}
          {selected && REGIONS[selected] && (
            <Card style={{ background: `${REGIONS[selected].color}18`, border: `0.5px solid ${REGIONS[selected].color}44` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: REGIONS[selected].color, boxShadow: `0 0 8px ${REGIONS[selected].color}88` }} />
                <span style={{ fontWeight: 500, fontSize: 15, color: t.text }}>{REGIONS[selected].name}</span>
              </div>
              <p style={{ fontSize: 13, color: t.textSub, lineHeight: 1.7, marginBottom: 12 }}>{REGIONS[selected].desc}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <GBtn size="sm" variant={REGIONS[selected].variant} onClick={() => setPage("scan")}>Scan for This</GBtn>
                <GBtn size="sm" variant="ghost" onClick={() => setSelected(null)}>Dismiss</GBtn>
              </div>
            </Card>
          )}

          <Card>
            <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: t.textMuted, marginBottom: 12 }}>Region Guide</p>
            {[
              ["#E8605A","Glioma",           "Cerebral hemispheres, frontal & parietal lobes"],
              ["#F5A623","Meningioma",        "Outer meningeal layers, dura mater"],
              ["#5BA8F5","Pituitary Tumour",  "Sella turcica, base of the skull"],
              ["#52C97F","No Tumour",         "No abnormal region identified"],
            ].map(([c,n,d]) => (
              <div key={n} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: c, boxShadow: `0 0 6px ${c}`, marginTop: 4, flexShrink: 0 }} />
                <div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: t.text }}>{n}</span>
                  <span style={{ fontSize: 12, color: t.textMuted }}> — {d}</span>
                </div>
              </div>
            ))}
            <GBtn onClick={() => setPage("scan")} style={{ marginTop: 8 }}>⬆ Scan My MRI</GBtn>
          </Card>
        </div>
      </div>
    </PageWrap>
  );
}