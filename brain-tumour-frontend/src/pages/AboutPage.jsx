import { useTheme } from "../App";
import { GBtn } from "../components/GBtn";
import { Card } from "../components/Card";
import { PageWrap } from "../components/PageWrap";

export function AboutPage({ setPage, bp }) {
  const { t } = useTheme();
  const isDesktop = bp === "desktop";

  return (
    <PageWrap bp={bp}>
      <p style={{ fontSize: 11, letterSpacing: "2px", color: t.textMuted, textTransform: "uppercase", marginBottom: 6 }}>Information</p>
      <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: isDesktop ? 52 : 38, fontWeight: 300, letterSpacing: "-1px", marginBottom: 24, color: t.text }}>
        About <em>NeuroScan</em>
      </h1>

  <div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: 12,
  }}
>
  {/* MODEL SECTION */}
  <Card>
    <p
      style={{
        fontFamily: "'Cormorant Garamond',serif",
        fontSize: 20,
        fontWeight: 500,
        marginBottom: 8,
        color: t.text,
      }}
    >
      The Model
    </p>

    <p
      style={{
        fontSize: 13,
        color: t.textSub,
        lineHeight: 1.75,
      }}
    >
      The classification module employed in this work is based on a
      Convolutional Neural Network (CNN) designed and implemented specifically
      for the task of brain tumour classification from magnetic resonance
      imaging (MRI) scans. Unlike approaches that utilize transfer learning
      from large-scale pre-trained architectures, the proposed network was
      developed independently, allowing architectural decisions to be tailored
      to the characteristics of the dataset and the computational requirements
      of the application.
    </p>
  </Card>

  {/* TEAM + ACADEMIC GUIDANCE */}
  <div
    style={{
      display: "grid",
      gridTemplateColumns: isDesktop ? "0.9fr 1.6fr" : "1fr",
      gap: 16,
    }}
  >
    {/* TEAM MEMBERS */}
    <Card>
      <h3
        style={{
          margin: "0 0 14px",
          color: t.accent,
          fontSize: 18,
          fontWeight: 600,
        }}
      >
        Team Members
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 10,
        }}
      >
        {[
          "Sparshak Ghosh",
          "Tanmoy Sarkar",
          "Rohan Sen",
          "Utsav Pandit",
        ].map((member) => (
          <div
            key={member}
            style={{
              padding: "12px",
              borderRadius: 10,
              background: `${t.accent}12`,
              border: `1px solid ${t.accent}30`,
              textAlign: "center",
              fontWeight: 600,
              color: t.text,
              minHeight: 72,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {member}
          </div>
        ))}
      </div>
    </Card>

    {/* ACADEMIC GUIDANCE */}
    <Card>
      <h3
        style={{
          margin: "0 0 14px",
          color: t.accent,
          fontSize: 18,
          fontWeight: 600,
        }}
      >
        Academic Guidance
      </h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
          gap: 12,
          height: "85%",
        }}
      >
        {/* Mentor */}
        <div
          style={{
            padding: "16px",
            borderRadius: 12,
            background: `${t.accent}12`,
            border: `1px solid ${t.accent}30`,
          }}
        >
          <div
            style={{
              color: t.accent,
              fontWeight: 600,
              fontSize: 14,
              marginBottom: 8,
            }}
          >
            Project Mentor
          </div>

          <div
            style={{
              color: t.text,
              fontWeight: 600,
              fontSize: 16,
              marginBottom: 8,
            }}
          >
            Mrs. Imama Ajmi
          </div>

          <div
            style={{
              color: t.textSub,
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            Academic supervision, research guidance, and continuous evaluation
            throughout the development of the proposed system.
          </div>
        </div>

        {/* Co-Guide */}
        <div
          style={{
            padding: "16px",
            borderRadius: 12,
            background: `${t.accent}12`,
            border: `1px solid ${t.accent}30`,
          }}
        >
          <div
            style={{
              color: t.accent,
              fontWeight: 600,
              fontSize: 14,
              marginBottom: 8,
            }}
          >
            Project Co-Guide
          </div>

          <div
            style={{
              color: t.text,
              fontWeight: 600,
              fontSize: 16,
              marginBottom: 8,
            }}
          >
            Dr. Pratap Chandra Mandal
          </div>

          <div
            style={{
              color: t.textSub,
              fontSize: 13,
              lineHeight: 1.6,
            }}
          >
            Technical review, methodology validation, and assessment of project
            outcomes during implementation and testing.
          </div>
        </div>
      </div>
    </Card>
  </div>

  {/* CAUTION SECTION */}
  <Card
    style={{
      background: t.warningSoft,
      border: `0.5px solid ${t.warning}33`,
    }}
  >
    <p
      style={{
        fontSize: 12,
        color: t.warning,
        lineHeight: 1.7,
        margin: 0,
      }}
    >
      ⚠ Research purposes only. This system is intended to demonstrate the
      application of deep learning techniques in medical image classification
      and should not be considered a substitute for professional clinical
      diagnosis. All medical decisions should be made in consultation with
      qualified healthcare professionals.
    </p>
  </Card>
</div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
        <GBtn onClick={() => setPage("scan")}>Start Scanning</GBtn>
      </div>
    </PageWrap>
  );
}