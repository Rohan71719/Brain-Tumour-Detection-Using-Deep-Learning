// 4 model output classes — color, badge label, region description
export const CLS = {
  "Glioma":           { color: "#E8605A", soft: "rgba(232,96,90,0.15)",  label: "High Risk", loc: "Cerebral hemispheres, frontal and parietal lobes." },
  "Meningioma":       { color: "#F5A623", soft: "rgba(245,166,35,0.15)", label: "Moderate",  loc: "Outer meningeal layers, dura mater, convexities." },
  "Pituitary Tumour": { color: "#5BA8F5", soft: "rgba(91,168,245,0.15)", label: "Low Risk",  loc: "Sella turcica, base of skull, near optic chiasm." },
  "No Tumour":        { color: "#52C97F", soft: "rgba(82,201,127,0.15)", label: "Healthy",   loc: "No abnormal mass detected across all regions." },
};