import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

export const metadata = {
  title: "About",
  description:
    "Prothom Analytica India is a research-first technology company incorporated in June 2024. We build organized systems for India's most ignored problems. Our first product is YPark — India's parking marketplace.",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <TheName />
      <CompanyStory />
      <FoundingFacts />
      <ResearchPhilosophy />
      {/* <TheTeam /> */}
      <Vision />
      <Footer />
    </main>
  );
}

// ─────────────────────────────────────────
// HERO
// ─────────────────────────────────────────
function AboutHero() {
  return (
    <section
      style={{
        background: "#FFFFFF",
        paddingTop: "9rem",
        paddingBottom: "5rem",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid #E2EBF6",
      }}
    >
      {/* Grid pattern */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute", inset: 0,
          pointerEvents: "none", opacity: 0.5,
        }}
      />

      {/* Top blue tint */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: "300px",
        background: "linear-gradient(180deg, #EBF4FF 0%, transparent 100%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{ position: "relative", zIndex: 1 }}>

        {/* Breadcrumb */}
        <div style={{
          display: "flex", alignItems: "center", gap: "0.5rem",
          marginBottom: "2.5rem",
        }}>
          <Link href="/" style={{
            fontSize: "0.75rem", color: "#8BA8C8",
            fontFamily: "'Inter', sans-serif",
            textDecoration: "none", fontWeight: 500,
            transition: "color 0.2s",
          }}>
            Home
          </Link>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#C5D8EF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span style={{
            fontSize: "0.75rem", color: "#506A84",
            fontFamily: "'Inter', sans-serif", fontWeight: 600,
          }}>
            About
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          alignItems: "center",
        }}
          className="about-hero-grid"
        >
          {/* Left */}
          <div style={{ maxWidth: "620px" }}>
            <span className="section-label">About Us</span>
            <h1
              style={{
                fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-1.5px",
                color: "#0D1B2A",
                marginBottom: "1.5rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              Research first.{" "}
              <span style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Always.
              </span>
            </h1>
            <p style={{
              fontSize: "clamp(1rem, 1.8vw, 1.15rem)",
              color: "#506A84",
              lineHeight: 1.8,
              fontFamily: "'Inter', sans-serif",
              maxWidth: "520px",
            }}>
              We are Prothom Analytica India — a small team that spends
              months understanding problems before writing a single line
              of code. This is our story.
            </p>
          </div>

          {/* Right — company card */}
          <div style={{
            background: "#0D1B2A",
            borderRadius: "1.5rem",
            padding: "2rem",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Gradient top */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "3px",
              background: "linear-gradient(90deg, #00C9A7, #1565C0)",
            }} />
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }} />

            <div style={{ position: "relative", zIndex: 1 }}>
              {/* Logo */}
              <div style={{
                display: "flex", alignItems: "center",
                gap: "0.875rem", marginBottom: "1.75rem",
              }}>
                <div style={{
                  width: "48px", height: "48px",
                  borderRadius: "14px",
                  background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: "24px", color: "white",
                }}>
                  P
                </div>
                <div>
                  <div style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 800, fontSize: "1rem",
                    color: "#E8F4FD",
                  }}>
                    Prothom Analytica India
                  </div>
                  <div style={{
                    fontSize: "0.72rem", color: "#506A84",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Pvt. Ltd.
                  </div>
                </div>
              </div>

              {/* Facts */}
              {[
                { label: "Incorporated", value: "June 14, 2024" },
                { label: "Type", value: "Private Limited" },
                { label: "Based in", value: "India" },
                { label: "First Product", value: "YPark" },
                { label: "Status", value: "Active & Building" },
              ].map((fact, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.625rem 0",
                    borderBottom: i < 4 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  }}
                >
                  <span style={{
                    fontSize: "0.75rem", color: "#506A84",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {fact.label}
                  </span>
                  <span style={{
                    fontSize: "0.82rem", fontWeight: 700,
                    color: "#E8F4FD",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .about-hero-grid {
            grid-template-columns: 1fr 380px !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────
// THE NAME
// ─────────────────────────────────────────
function TheName() {
  return (
    <section style={{
      background: "#0D1B2A",
      padding: "6rem 0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "500px", height: "300px",
        borderRadius: "9999px",
        background: "radial-gradient(ellipse, rgba(0,201,167,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        {/* Bengali */}
        <div style={{
          fontSize: "clamp(4rem, 10vw, 8rem)",
          fontWeight: 800,
          color: "rgba(255,255,255,0.04)",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          lineHeight: 1,
          marginBottom: "-2rem",
          userSelect: "none",
        }}>
          প্রথম
        </div>

        <h2 style={{
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-2px",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          position: "relative", zIndex: 1,
          marginBottom: "1.5rem",
        }}>
          <span style={{
            background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Prothom.
          </span>
          <br />
          <span style={{
            color: "#E8F4FD",
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            letterSpacing: "-0.5px",
          }}>
            প্রথম. First.
          </span>
        </h2>

        <p style={{
          fontSize: "clamp(1rem, 2vw, 1.2rem)",
          color: "#8BA8C8",
          lineHeight: 1.8,
          maxWidth: "560px",
          margin: "0 auto 3rem",
          fontFamily: "'Inter', sans-serif",
        }}>
          Not first to market. Not first to raise funding.
          <br />
          First to understand. First to go to the ground.
          First to ask why a problem stayed unsolved.
        </p>

        {/* Three meanings */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "1.25rem",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.04)",
          maxWidth: "700px",
          margin: "0 auto",
        }}>
          {[
            {
              word: "First",
              meaning: "First to research the problem at ground level",
              color: "#00C9A7",
            },
            {
              word: "Prothom",
              meaning: "First to build a real organized system for it",
              color: "#1565C0",
            },
            {
              word: "প্রথম",
              meaning: "First to treat the ignored majority as priority",
              color: "#00BCD4",
            },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                padding: "1.75rem",
                background: "#0D1B2A",
                textAlign: "left",
                transition: "background 0.2s ease",
                cursor: "default",
              }}>
              <div style={{
                fontFamily: "'Space Grotesk', monospace",
                fontSize: "1.1rem",
                fontWeight: 700,
                color: item.color,
                marginBottom: "0.5rem",
              }}>
                {item.word}
              </div>
              <div style={{
                fontSize: "0.8rem",
                color: "#506A84",
                lineHeight: 1.6,
                fontFamily: "'Inter', sans-serif",
              }}>
                {item.meaning}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// COMPANY STORY
// ─────────────────────────────────────────
function CompanyStory() {
  return (
    <section style={{
      background: "#FFFFFF",
      borderTop: "1px solid #E2EBF6",
      padding: "7rem 0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        top: "-60px", right: "-60px",
        width: "400px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(21,101,192,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "4rem",
          alignItems: "start",
        }}
          className="story-grid"
        >
          {/* Left — label and heading */}
          <div>
            <span className="section-label">Our Story</span>
            <h2 className="section-heading">
              Why we{" "}
              <span style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                exist.
              </span>
            </h2>

            {/* Timeline */}
            <div style={{
              marginTop: "3rem",
              position: "relative",
            }}>
              {/* Line */}
              <div style={{
                position: "absolute",
                top: "20px", left: "19px",
                width: "2px",
                height: "calc(100% - 40px)",
                background: "linear-gradient(180deg, #00C9A7, #1565C0)",
                opacity: 0.25,
              }} />

              {[
                {
                  year: "The Problem",
                  text: "It started on an ordinary day — circling blocks, wasting time, unable to find a single free parking space. When we finally found one, the attendant was using a notebook. The owner had no idea how much was collected that day.",
                  color: "#00C9A7",
                  icon: "🔍",
                },
                {
                  year: "The Realization",
                  text: "The problem was not finding parking. The problem was that nobody had organized it. Owners losing revenue. Staff with zero accountability. Drivers with no information. The same story in every Indian city.",
                  color: "#1565C0",
                  icon: "💡",
                },
                {
                  year: "June 2024",
                  text: "Prothom Analytica India Pvt. Ltd. was incorporated with one commitment — research first, always. Months of ground research before a single line of code. Talking to parking operators, building managers, daily drivers across multiple cities.",
                  color: "#1E88E5",
                  icon: "🏗️",
                },
                {
                  year: "Now",
                  text: "YPark is live — India's first organized parking marketplace. Connecting parking owners with daily drivers through one platform. Six cities. Two parking types. One organized system.",
                  color: "#00BCD4",
                  icon: "🚀",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "1.5rem",
                    paddingBottom: i < 3 ? "2.5rem" : "0",
                  }}
                >
                  {/* Circle */}
                  <div style={{
                    width: "40px", height: "40px",
                    borderRadius: "9999px",
                    background: `${item.color}12`,
                    border: `2px solid ${item.color}`,
                    display: "flex", alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0, zIndex: 1,
                    position: "relative",
                    fontSize: "1rem",
                  }}>
                    {item.icon}
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "0.72rem", fontWeight: 700,
                      color: item.color, letterSpacing: "0.08em",
                      marginBottom: "0.5rem",
                      fontFamily: "'Space Grotesk', monospace",
                    }}>
                      {item.year}
                    </div>
                    <p style={{
                      fontSize: "0.9rem", color: "#506A84",
                      lineHeight: 1.8,
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — quote + product */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}>
            {/* Pull quote */}
            <div style={{
              background: "#F4F9FF",
              border: "1px solid #E2EBF6",
              borderLeft: "4px solid #00C9A7",
              borderRadius: "0 1rem 1rem 0",
              padding: "1.75rem",
            }}>
              <p style={{
                fontSize: "1.05rem",
                fontWeight: 700,
                color: "#0D1B2A",
                lineHeight: 1.55,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                marginBottom: "1rem",
              }}>
                &quot;The problem was not finding parking. The problem was that
                nobody had organized it.&quot;
              </p>
              <div style={{
                fontSize: "0.75rem", color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
              }}>
                — Founding observation, 2024
              </div>
            </div>

            {/* What we committed to */}
            <div style={{
              background: "#FFFFFF",
              border: "1px solid #E2EBF6",
              borderRadius: "1.25rem",
              padding: "1.75rem",
              boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
            }}>
              <div style={{
                fontSize: "0.65rem", fontWeight: 700,
                color: "#8BA8C8", letterSpacing: "0.12em",
                textTransform: "uppercase", marginBottom: "1.25rem",
                fontFamily: "'Inter', sans-serif",
              }}>
                Our commitment from day one
              </div>
              {[
                "Research before code. Always.",
                "Build for the most constrained user first.",
                "Design for 10 million users from day one.",
                "Move deliberately. Build things that last.",
              ].map((c, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex", alignItems: "flex-start",
                    gap: "0.75rem",
                    padding: "0.625rem 0",
                    borderBottom: i < 3 ? "1px solid #F4F9FF" : "none",
                  }}
                >
                  <div style={{
                    width: "18px", height: "18px",
                    borderRadius: "9999px",
                    background: "rgba(0,201,167,0.1)",
                    border: "1px solid rgba(0,201,167,0.25)",
                    display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0,
                    marginTop: "0.1rem",
                  }}>
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
                      stroke="#00C9A7" strokeWidth="3"
                      strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span style={{
                    fontSize: "0.85rem", color: "#2C3E50",
                    fontFamily: "'Inter', sans-serif",
                    lineHeight: 1.6, fontWeight: 500,
                  }}>
                    {c}
                  </span>
                </div>
              ))}
            </div>

            {/* YPark CTA */}
            <div style={{
              background: "linear-gradient(135deg, #1565C0, #1E88E5)",
              borderRadius: "1.25rem",
              padding: "1.5rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
              boxShadow: "0 4px 20px rgba(21,101,192,0.25)",
            }}>
              <div>
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "0.25rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Our First Product
                </div>
                <div style={{
                  fontSize: "1rem", fontWeight: 800,
                  color: "white",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  YPark — India&apos;s Parking Marketplace
                </div>
              </div>
              <a
                href="https://ypark.in"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0.625rem 1.25rem",
                  borderRadius: "0.75rem",
                  background: "rgba(255,255,255,0.15)",
                  color: "white",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  fontFamily: "'Inter', sans-serif",
                  whiteSpace: "nowrap",
                  transition: "background 0.2s ease",
                  flexShrink: 0,
                }}>
                Visit →
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .story-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────
// FOUNDING FACTS
// ─────────────────────────────────────────
function FoundingFacts() {
  return (
    <section style={{
      background: "#F4F9FF",
      borderTop: "1px solid #E2EBF6",
      padding: "5rem 0",
    }}>
      <div className="section-wrap">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "0",
          background: "#FFFFFF",
          border: "1px solid #E2EBF6",
          borderRadius: "1.5rem",
          overflow: "hidden",
          boxShadow: "0 2px 16px rgba(13,27,42,0.05)",
        }}>
          {/* Gradient top */}
          <div style={{
            gridColumn: "1 / -1",
            height: "4px",
            background: "linear-gradient(90deg, #00C9A7, #1565C0, #1E88E5, #00BCD4)",
          }} />

          {[
            {
              value: "June 2024",
              label: "Incorporated",
              sub: "Pvt. Ltd. registered",
              color: "#00C9A7",
              icon: "📅",
            },
            {
              value: "India",
              label: "Based in",
              sub: "Building for India",
              color: "#1565C0",
              icon: "🇮🇳",
            },
            {
              value: "6 Cities",
              label: "At launch",
              sub: "Expanding fast",
              color: "#1E88E5",
              icon: "🏙️",
            },
            {
              value: "2 Apps",
              label: "In ecosystem",
              sub: "YPark + YPartner",
              color: "#00BCD4",
              icon: "📱",
            },
          ].map((fact, i) => (
            <div
              key={i}
              style={{
                padding: "2.5rem 2rem",
                borderRight: i < 3 ? "1px solid #E2EBF6" : "none",
                transition: "background 0.2s ease",
                cursor: "default",
              }}
              className="fact-item"
            >
              <div style={{ fontSize: "1.75rem", marginBottom: "0.875rem" }}>
                {fact.icon}
              </div>
              <div style={{
                fontFamily: "'Space Grotesk', monospace",
                fontSize: "1.5rem",
                fontWeight: 700,
                color: fact.color,
                letterSpacing: "-0.5px",
                marginBottom: "0.375rem",
                lineHeight: 1,
              }}>
                {fact.value}
              </div>
              <div style={{
                fontSize: "0.875rem", fontWeight: 700,
                color: "#0D1B2A",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                marginBottom: "0.2rem",
              }}>
                {fact.label}
              </div>
              <div style={{
                fontSize: "0.75rem", color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
              }}>
                {fact.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .fact-item {
            border-right: none !important;
            border-bottom: 1px solid #E2EBF6 !important;
          }
          .fact-item:last-child {
            border-bottom: none !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────
// RESEARCH PHILOSOPHY
// ─────────────────────────────────────────
function ResearchPhilosophy() {
  return (
    <section style={{
      background: "#FFFFFF",
      borderTop: "1px solid #E2EBF6",
      padding: "7rem 0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute",
        bottom: "-80px", left: "-80px",
        width: "400px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(0,201,167,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span className="section-label">Research Philosophy</span>
          <h2 className="section-heading">
            Three principles we{" "}
            <span style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              never compromise.
            </span>
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}>
          {[
            {
              number: "01",
              title: "Talk to the people with the problem first.",
              sub: "Before we talk to investors.",
              body: "Every product we build starts with weeks of conversations with the people who actually face the problem. Not advisors. Not industry reports. The person on the ground.",
              color: "#00C9A7",
              bg: "rgba(0,201,167,0.06)",
              border: "rgba(0,201,167,0.15)",
            },
            {
              number: "02",
              title: "Understand why it stayed unsolved.",
              sub: "Before we decide how to solve it.",
              body: "Every ignored problem has a reason it stayed ignored. We spend time finding that reason. Most startups skip this step entirely. We treat it as the most important step.",
              color: "#1565C0",
              bg: "rgba(21,101,192,0.06)",
              border: "rgba(21,101,192,0.15)",
            },
            {
              number: "03",
              title: "Build for the least resourced first.",
              sub: "If it works for them, it works for everyone.",
              body: "A roadside operator in Bhubaneswar with a basic Android phone and patchy internet is our primary user. If our product works for them — it works for the mall manager in Bengaluru too.",
              color: "#00BCD4",
              bg: "rgba(0,188,212,0.06)",
              border: "rgba(0,188,212,0.15)",
            },
          ].map((p, i) => (
            <div
              key={i}
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
                borderRadius: "1.5rem",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                transition: "all 0.3s ease",
                cursor: "default",
              }}>
              <div style={{
                fontFamily: "'Space Grotesk', monospace",
                fontSize: "0.7rem", fontWeight: 700,
                color: p.color, letterSpacing: "0.12em",
              }}>
                {p.number}
              </div>
              <h3 style={{
                fontSize: "1.05rem", fontWeight: 800,
                color: "#0D1B2A", lineHeight: 1.3,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}>
                {p.title}
              </h3>
              <div style={{
                fontSize: "0.78rem", fontWeight: 700,
                color: p.color, fontStyle: "italic",
                fontFamily: "'Inter', sans-serif",
              }}>
                {p.sub}
              </div>
              <p style={{
                fontSize: "0.875rem", color: "#506A84",
                lineHeight: 1.75,
                fontFamily: "'Inter', sans-serif",
                flexGrow: 1,
              }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// THE TEAM
// ─────────────────────────────────────────
function TheTeam() {
  return (
    <section style={{
      background: "#F4F9FF",
      borderTop: "1px solid #E2EBF6",
      padding: "7rem 0",
    }}>
      <div className="section-wrap">
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span className="section-label">The Team</span>
          <h2 className="section-heading">
            Small team.{" "}
            <span style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              Long horizon.
            </span>
          </h2>
          <p className="section-sub" style={{ margin: "1rem auto 0", textAlign: "center" }}>
            We are a focused team that moves deliberately.
            Every person builds. Nobody just manages.
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.25rem",
          marginBottom: "2.5rem",
        }}>
          {[
            {
              role: "Technical Founder",
              focus: "Product, Architecture & Engineering",
              icon: "⚙️",
              color: "#1565C0",
            },
            {
              role: "Co-founder & CEO",
              focus: "Strategy, Marketing & Partnerships",
              icon: "📈",
              color: "#00C9A7",
            },
            {
              role: "Backend Engineer",
              focus: "API, Database & Infrastructure",
              icon: "🗄️",
              color: "#1E88E5",
            },
            {
              role: "Flutter Engineer",
              focus: "Android & iOS Applications",
              icon: "📱",
              color: "#00BCD4",
            },
            {
              role: "Product Designer",
              focus: "UI, UX & Design System",
              icon: "🎨",
              color: "#9C27B0",
            },
          ].map((member, i) => (
            <div
              key={i}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2EBF6",
                borderRadius: "1.25rem",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
                boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
                transition: "all 0.2s ease",
                cursor: "default",
              }}>
              {/* Avatar placeholder */}
              <div style={{
                width: "48px", height: "48px",
                borderRadius: "14px",
                background: `${member.color}12`,
                border: `1px solid ${member.color}25`,
                display: "flex", alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
              }}>
                {member.icon}
              </div>

              <div>
                <div style={{
                  fontSize: "0.9rem", fontWeight: 700,
                  color: "#0D1B2A", marginBottom: "0.25rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {member.role}
                </div>
                <div style={{
                  fontSize: "0.78rem", color: "#506A84",
                  fontFamily: "'Inter', sans-serif",
                  lineHeight: 1.5,
                }}>
                  {member.focus}
                </div>
              </div>

              <div style={{
                display: "inline-flex",
                width: "fit-content",
                padding: "0.2rem 0.625rem",
                borderRadius: "9999px",
                background: `${member.color}10`,
                border: `1px solid ${member.color}25`,
              }}>
                <span style={{
                  fontSize: "0.62rem", fontWeight: 700,
                  color: member.color,
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: "0.04em",
                }}>
                  Building
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Hiring note */}
        <div style={{
          background: "#0D1B2A",
          borderRadius: "1.25rem",
          padding: "2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
          flexWrap: "wrap",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "3px",
            background: "linear-gradient(90deg, #00C9A7, #1565C0)",
          }} />
          <div>
            <div style={{
              fontSize: "0.95rem", fontWeight: 700,
              color: "#E8F4FD", marginBottom: "0.375rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              We are a small team with a long horizon.
            </div>
            <div style={{
              fontSize: "0.82rem", color: "#506A84",
              fontFamily: "'Inter', sans-serif",
            }}>
              We hire slowly and carefully.
              If you believe in research-first building — talk to us.
            </div>
          </div>
          <Link
            href="/#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.375rem",
              padding: "0.625rem 1.25rem",
              borderRadius: "0.75rem",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#E8F4FD",
              fontSize: "0.8rem",
              fontWeight: 700,
              textDecoration: "none",
              fontFamily: "'Inter', sans-serif",
              whiteSpace: "nowrap",
              transition: "background 0.2s ease",
              flexShrink: 0,
            }}>
            Get in Touch →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// VISION
// ─────────────────────────────────────────
function Vision() {
  return (
    <section style={{
      background: "#0D1B2A",
      padding: "7rem 0",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }} />
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "600px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(ellipse, rgba(21,101,192,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{
        position: "relative", zIndex: 1,
        textAlign: "center",
      }}>
        <span className="section-label">Our Vision</span>

        <h2 style={{
          fontSize: "clamp(1.75rem, 4vw, 3rem)",
          fontWeight: 800, lineHeight: 1.2,
          letterSpacing: "-0.5px",
          color: "#E8F4FD",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          maxWidth: "700px",
          margin: "0 auto 1.5rem",
        }}>
          India&apos;s organized future will not be built in one move.
        </h2>

        <p style={{
          fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
          color: "#8BA8C8",
          lineHeight: 1.8,
          maxWidth: "560px",
          margin: "0 auto 3rem",
          fontFamily: "'Inter', sans-serif",
        }}>
          It will be built product by product. Problem by problem.
          System by system. Prothom Analytica is building that future —
          one carefully researched solution at a time.
        </p>

        {/* Divider */}
        <div style={{
          width: "48px", height: "2px",
          background: "linear-gradient(90deg, #00C9A7, #1565C0)",
          margin: "0 auto 3rem",
          borderRadius: "9999px",
        }} />

        {/* CTAs */}
        <div style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}>
          <a
            href="https://ypark.in"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Visit YPark
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
          <Link href="/#contact" className="btn-secondary about-vision-contact-btn" style={{
            borderColor: "rgba(255,255,255,0.15)",
            color: "#E8F4FD",
          }}>
            Get in Touch
          </Link>
        </div>
      </div>

      <style>{`
        .about-vision-contact-btn:hover {
          background: rgba(255,255,255,0.1) !important;
          border-color: rgba(255,255,255,0.28) !important;
          color: #E8F4FD !important;
        }
      `}</style>
    </section>
  );
}