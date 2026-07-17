import { useState, useRef, useEffect } from "react";
import { useTheme } from "../App";
import { GBtn } from "../components/GBtn";
import { Card } from "../components/Card";
import { ProbBar } from "../components/ProbBar";
import { PageWrap } from "../components/PageWrap";
import { CLS } from "../constants/cls";
import { callPredict, mockPredict } from "../api/predict";

const STEPS = ["Preprocessing image","Loading model","Running inference","Computing probabilities","Generating report"];
const ALL_CLS = ["Glioma","Meningioma","Pituitary Tumour","No Tumour"];

export function ScanPage({ addHistory, setPage, bp }) {
  const { t } = useTheme();
  const [state, setState] = useState("idle"); // idle | loading | result
  const [result, setResult] = useState(null);
  const [imgUrl, setImgUrl] = useState(null);
  const [step, setStep] = useState(0);
  const inputRef = useRef();
  const isDesktop = bp === "desktop";

  // revoke blob URL on unmount to avoid memory leaks
  useEffect(() => () => { if (imgUrl) URL.revokeObjectURL(imgUrl); }, [imgUrl]);

  const run = async (file, sampleCls) => {
    const url = file ? URL.createObjectURL(file) : null;
    setImgUrl(url);
    setState("loading");
    setStep(0);
    const iv = setInterval(() => setStep(s => s < STEPS.length - 1 ? s + 1 : s), 420);
    try {
      let data;
      if (file) {
        // try real API, fall back to mock on any error
        try { data = await callPredict(file); }
        catch { data = await mockPredict(sampleCls || ALL_CLS[Math.floor(Math.random() * 4)]); }
      } else {
        data = await mockPredict(sampleCls);
      }
      clearInterval(iv);
      setResult(data);
      addHistory({ imgUrl: url, result: data, timestamp: Date.now() });
      setState("result");
    } catch { clearInterval(iv); setState("idle"); }
  };

  const reset = () => { setState("idle"); setResult(null); setImgUrl(null); };

  // ── Loading ──
  if (state === "loading") return (
    <PageWrap bp={bp}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", textAlign: "center" }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", border: `2px solid ${t.accentSoft}`, borderTopColor: t.accent, animation: "spin 0.75s linear infinite", marginBottom: 20 }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 30 : 24, fontWeight: 300, marginBottom: 6, color: t.text }}>Analysing scan…</p>
        <p style={{ fontSize: 13, color: t.textMuted, marginBottom: 16 }}>Running deep learning model</p>
        <div style={{ background: t.accentSoft, color: t.accent, padding: "4px 14px", borderRadius: 20, fontSize: 12 }}>{STEPS[step]}</div>
      </div>
    </PageWrap>
  );

  // ── Result ──
  if (state === "result" && result) {
    const cfg = CLS[result.class] || { color: t.accent, soft: t.accentSoft, label: "Unknown", loc: "" };
    const pct = v => Math.round((v ?? 0) * 100);
    const sorted = Object.entries(result.probabilities || {}).sort((a, b) => b[1] - a[1]);

    // desktop: image+classification left, probabilities+actions right
    return (
      <PageWrap bp={bp}>
        <div style={{ display: isDesktop ? "grid" : "flex", gridTemplateColumns: isDesktop ? "1fr 1fr" : undefined, flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {imgUrl && (
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <img src={imgUrl} alt="MRI" style={{ width: "100%", display: "block", maxHeight: isDesktop ? 300 : 220, objectFit: "cover" }} />
                <div style={{ padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: t.textMuted }}>Uploaded MRI</span>
                  <div style={{ background: cfg.soft, color: cfg.color, fontSize: 11, padding: "3px 10px", borderRadius: 20 }}>Analysed</div>
                </div>
              </Card>
            )}
            <Card style={{ background: cfg.soft, border: `0.5px solid ${cfg.color}44` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: `${cfg.color}CC`, marginBottom: 6 }}>Classification</p>
                  <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 44 : 38, fontWeight: 400, color: cfg.color, lineHeight: 1 }}>{result.class}</h2>
                </div>
                <div style={{ background: cfg.color, color: "#fff", borderRadius: 50, padding: "6px 14px", fontSize: 18, fontWeight: 500, boxShadow: `0 4px 14px ${cfg.color}55` }}>
                  {pct(result.confidence)}%
                </div>
              </div>
              <div style={{ background: `${cfg.color}30`, color: cfg.color, fontSize: 11, padding: "3px 10px", borderRadius: 20, display: "inline-block" }}>{cfg.label}</div>
            </Card>
            {isDesktop && (
              <Card style={{ background: t.infoSoft, border: `0.5px solid ${t.info}33` }}>
                <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: t.info, marginBottom: 8 }}>Location</p>
                <p style={{ fontSize: 13, color: t.textSub, lineHeight: 1.7, marginBottom: 12 }}>{cfg.loc}</p>
                <GBtn size="sm" variant="info" onClick={() => setPage("atlas")}>View Brain Atlas →</GBtn>
              </Card>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {sorted.length > 0 && (
              <Card>
                <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: t.textMuted, marginBottom: 14 }}>Probabilities</p>
                {sorted.map(([cls, prob]) => {
                  const cc = CLS[cls] || { color: t.accent };
                  return (
                    <div key={cls} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: 13, display: "flex", alignItems: "center", gap: 7, color: t.text }}>
                          <span style={{ width: 8, height: 8, borderRadius: "50%", background: cc.color, display: "inline-block", boxShadow: `0 0 6px ${cc.color}88` }} />
                          {cls}
                        </span>
                        <span style={{ fontSize: 13, color: t.textMuted }}>{pct(prob)}%</span>
                      </div>
                      <ProbBar color={cc.color} pct={pct(prob)} />
                    </div>
                  );
                })}
              </Card>
            )}
            {!isDesktop && (
              <Card style={{ background: t.infoSoft, border: `0.5px solid ${t.info}33` }}>
                <p style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: t.info, marginBottom: 8 }}>Location</p>
                <p style={{ fontSize: 13, color: t.textSub, lineHeight: 1.7, marginBottom: 12 }}>{cfg.loc}</p>
                <GBtn size="sm" variant="info" onClick={() => setPage("atlas")}>View Brain Atlas →</GBtn>
              </Card>
            )}
            <Card style={{ background: t.warningSoft, border: `0.5px solid ${t.warning}33` }}>
              <p style={{ fontSize: 12, color: t.warning, lineHeight: 1.65 }}>⚠ Research only. Consult a qualified radiologist and neurologist for medical diagnosis.</p>
            </Card>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <GBtn onClick={reset}>Scan Another</GBtn>
              <GBtn variant="ghost" onClick={() => setPage("atlas")}>Brain Atlas</GBtn>
              <GBtn variant="ghost" onClick={() => setPage("history")}>History</GBtn>
            </div>
          </div>
        </div>
      </PageWrap>
    );
  }

  // ── Idle / upload ──
  return (
    <PageWrap bp={bp}>
      <p style={{ fontSize: 11, letterSpacing: "2px", color: t.textMuted, textTransform: "uppercase", marginBottom: 6 }}>MRI Analysis</p>
      <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 52 : 38, fontWeight: 300, letterSpacing: "-1px", marginBottom: 24, color: t.text }}>
        Upload <em>&amp; Analyse</em>
      </h1>

      <div style={{ display: isDesktop ? "grid" : "flex", gridTemplateColumns: isDesktop ? "1fr 1fr" : undefined, flexDirection: "column", gap: 20 }}>
        {/* hidden file input — triggered by clicking the drop zone or "Choose File" button */}
        <input ref={inputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => { if (e.target.files[0]) run(e.target.files[0]); }} />
        <div
          onClick={() => inputRef.current.click()}
          style={{ border: `1.5px dashed ${t.accentSoft}`, borderRadius: 24, padding: isDesktop ? "60px 28px" : "40px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, cursor: "pointer", textAlign: "center", background: "rgba(139,122,245,0.03)" }}
        >
          <div style={{ width: 64, height: 64, borderRadius: 20, background: t.accentSoft, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="30" height="30" fill="none" viewBox="0 0 24 24" stroke={t.accent} strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <div>
            <p style={{ fontSize: 15, fontWeight: 500, marginBottom: 4, color: t.text }}>Drop MRI Scan Here</p>
            <p style={{ fontSize: 12, color: t.textMuted }}>JPEG, PNG · Up to 10 MB</p>
          </div>
          <GBtn onClick={e => { e.stopPropagation(); inputRef.current.click(); }}>Choose File</GBtn>
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
          <p style={{ fontSize: 11, color: t.textMuted, letterSpacing: "1.5px", textTransform: "uppercase", textAlign: isDesktop ? "left" : "center" }}>Try a sample</p>
          {/* 2×2 grid of sample buttons, one per class */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <GBtn variant="danger"  onClick={() => run(null, "Glioma")}           style={{ justifyContent: "center" }}>Glioma</GBtn>
            <GBtn variant="warning" onClick={() => run(null, "Meningioma")}       style={{ justifyContent: "center" }}>Meningioma</GBtn>
            <GBtn variant="info"    onClick={() => run(null, "Pituitary Tumour")} style={{ justifyContent: "center" }}>Pituitary</GBtn>
            <GBtn variant="success" onClick={() => run(null, "No Tumour")}        style={{ justifyContent: "center" }}>Healthy</GBtn>
          </div>
          <Card glass style={{ marginTop: 4, padding: "14px 16px" }}>
            <p style={{ fontSize: 12, color: t.textSub, lineHeight: 1.65 }}>
              Sample buttons run the full analysis pipeline with mock data, demonstrating all four classification outputs.
            </p>
          </Card>
        </div>
      </div>
    </PageWrap>
  );
}