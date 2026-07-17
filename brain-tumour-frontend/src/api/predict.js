// replace with live ngrok URL from Colab each session
export const API_BASE = "http://localhost:8000";

// normalise raw model class string → one of the 4 CLS keys
export const normaliseClass = (raw) => {
  if (!raw) return "No Tumour";
  const s = raw.toString().toLowerCase().replace(/_/g, " ").trim();
  if (s.includes("glioma"))                                                      return "Glioma";
  if (s.includes("mening"))                                                      return "Meningioma";
  if (s.includes("pituitary") || s.includes("pitui"))                            return "Pituitary Tumour";
  if (s.includes("no tumour") || s.includes("no tumor") ||
      s.includes("healthy")   || s.includes("normal"))                           return "No Tumour";
  return raw;
};

const normaliseProbs = (probs) => {
  if (!probs) return {};
  const out = {};
  for (const [k, v] of Object.entries(probs)) out[normaliseClass(k)] = v;
  return out;
};

// POST multipart to /predict → { class, confidence, probabilities }
export async function callPredict(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_BASE}/predict`, { method: "POST", body: form });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return {
    class:         normaliseClass(data.class ?? data.prediction ?? data.label ?? data.result ?? ""),
    confidence:    data.confidence ?? data.prob ?? 0,
    probabilities: normaliseProbs(data.probabilities ?? data.probs ?? data.scores ?? {}),
  };
}

// offline fallback / sample buttons — simulates a 2.2s inference
export async function mockPredict(cls) {
  await new Promise(r => setTimeout(r, 2200));
  const all = ["Glioma", "Meningioma", "Pituitary Tumour", "No Tumour"];
  const conf = 0.86 + Math.random() * 0.12;
  const others = all.filter(c => c !== cls);
  const probs = {};
  let rem = 1 - conf;
  others.forEach((c, i) => {
    const v = i < 2 ? rem * (0.3 + Math.random() * 0.3) : rem;
    probs[c] = Math.max(0, v);
    rem -= v;
  });
  probs[cls] = conf;
  return { class: cls, confidence: conf, probabilities: probs };
}