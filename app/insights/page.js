import Link from "next/link";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { insights, categories } from "@/lib/constants";

export const metadata = {
  title: "Insights",
  description:
    "Research, field findings and thinking from Prothom Analytica India. We publish what we learn about urban mobility, parking infrastructure and organized systems for India.",
};

const categoryColors = {
  "parking-industry": { bg: "#EBF4FF", color: "#1565C0", border: "#BDD2FF" },
  "urban-mobility": { bg: "rgba(0,201,167,0.08)", color: "#00A886", border: "rgba(0,201,167,0.2)" },
  "product": { bg: "rgba(30,136,229,0.08)", color: "#1E88E5", border: "rgba(30,136,229,0.2)" },
  "company": { bg: "rgba(156,39,176,0.08)", color: "#7B1FA2", border: "rgba(156,39,176,0.2)" },
  "smart-cities": { bg: "rgba(0,188,212,0.08)", color: "#00BCD4", border: "rgba(0,188,212,0.2)" },
};

const categoryIcons = {
  "parking-industry": "🅿️",
  "urban-mobility": "🏙️",
  "product": "⚙️",
  "company": "🔬",
  "smart-cities": "🌆",
};

export default function InsightsPage() {
  const featured = insights.filter((a) => a.featured);
  const rest = insights.filter((a) => !a.featured).slice(0, 6);

  return (
    <main>
      <Navbar />
      <InsightsHero />
      <InsightsBody featured={featured} rest={rest} />
      <Footer />
    </main>
  );
}

// ─────────────────────────────────────────
// HERO
// ─────────────────────────────────────────
function InsightsHero() {
  return (
    <section style={{
      background: "#FFFFFF",
      paddingTop: "9rem",
      paddingBottom: "4rem",
      borderBottom: "1px solid #E2EBF6",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Grid pattern */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute", inset: 0,
          pointerEvents: "none", opacity: 0.5,
        }}
      />

      {/* Top tint */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, height: "300px",
        background: "linear-gradient(180deg, #EBF4FF 0%, transparent 100%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{ position: "relative", zIndex: 1 }}>

        {/* Breadcrumb */}
        <div style={{
          display: "flex", alignItems: "center",
          gap: "0.5rem", marginBottom: "2.5rem",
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
            stroke="#C5D8EF" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <span style={{
            fontSize: "0.75rem", color: "#506A84",
            fontFamily: "'Inter', sans-serif", fontWeight: 600,
          }}>
            Insights
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          alignItems: "center",
        }}
          className="insights-hero-grid"
        >
          {/* Left */}
          <div>
            <span className="section-label">Insights</span>
            <h1 style={{
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
              fontWeight: 800, lineHeight: 1.05,
              letterSpacing: "-1.5px",
              color: "#0D1B2A",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              marginBottom: "1.25rem",
            }}>
              Research &{" "}
              <span style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                findings.
              </span>
            </h1>
            <p style={{
              fontSize: "clamp(0.95rem, 1.8vw, 1.1rem)",
              color: "#506A84", lineHeight: 1.8,
              fontFamily: "'Inter', sans-serif",
              maxWidth: "480px",
            }}>
              We publish what we learn — from the field, from building
              and from watching how Indian cities actually work.
              No marketing. Just thinking.
            </p>
          </div>

          {/* Right — category pills */}
          <div>
            <div style={{
              fontSize: "0.65rem", fontWeight: 700,
              color: "#8BA8C8", letterSpacing: "0.12em",
              textTransform: "uppercase", marginBottom: "1rem",
              fontFamily: "'Inter', sans-serif",
            }}>
              Browse by category
            </div>
            <div style={{
              display: "flex", flexWrap: "wrap", gap: "0.625rem",
            }}>
              {categories.map((cat) => {
                const colors = categoryColors[cat.slug] || categoryColors["product"];
                const icon = categoryIcons[cat.slug] || "📌";
                return (
                  <Link
                    key={cat.slug}
                    href={`/insights/category/${cat.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.375rem",
                      padding: "0.5rem 1rem",
                      borderRadius: "9999px",
                      background: colors.bg,
                      border: `1px solid ${colors.border}`,
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: colors.color,
                      textDecoration: "none",
                      fontFamily: "'Inter', sans-serif",
                      transition: "all 0.2s ease",
                    }}>
                    <span>{icon}</span>
                    {cat.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .insights-hero-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────
// BODY
// ─────────────────────────────────────────
function InsightsBody({ featured, rest }) {
  return (
    <section style={{
      background: "#F4F9FF",
      padding: "5rem 0",
      borderBottom: "1px solid #E2EBF6",
    }}>
      <div className="section-wrap">

        {/* ── Featured Articles ── */}
        {featured.length > 0 && (
          <div style={{ marginBottom: "4rem" }}>
            <div style={{
              display: "flex", alignItems: "center",
              gap: "0.75rem", marginBottom: "2rem",
            }}>
              <div style={{
                width: "4px", height: "20px",
                borderRadius: "9999px",
                background: "linear-gradient(180deg, #00C9A7, #1565C0)",
              }} />
              <span style={{
                fontSize: "0.72rem", fontWeight: 700,
                color: "#506A84", letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
              }}>
                Latest Insights
              </span>
            </div>

            {/* Featured — first article large, rest normal */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "1.25rem",
            }}
              className="featured-grid"
            >
              {/* Large featured card */}
              {featured[0] && (
                <ArticleCardLarge article={featured[0]} />
              )}

              {/* Remaining featured */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.25rem",
              }}>
                {featured.slice(1).map((article, i) => (
                  <ArticleCard key={article.slug} article={article} index={i} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── All Articles ── */}
        {rest.length > 0 && (
          <div>
            <div style={{
              display: "flex", alignItems: "center",
              gap: "0.75rem", marginBottom: "2rem",
            }}>
              <div style={{
                width: "4px", height: "20px",
                borderRadius: "9999px",
                background: "linear-gradient(180deg, #1565C0, #00BCD4)",
              }} />
              <span style={{
                fontSize: "0.72rem", fontWeight: 700,
                color: "#506A84", letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontFamily: "'Inter', sans-serif",
              }}>
                More Insights
              </span>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}>
              {rest.map((article, i) => (
                <ArticleCard key={article.slug} article={article} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* ── Empty state ── */}
        {featured.length === 0 && rest.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "6rem 2rem",
          }}>
            <div style={{ fontSize: "3rem", marginBottom: "1.25rem" }}>🔬</div>
            <h3 style={{
              fontSize: "1.25rem", fontWeight: 700,
              color: "#0D1B2A", marginBottom: "0.75rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Our first insights are being written.
            </h3>
            <p style={{
              fontSize: "0.875rem", color: "#506A84",
              fontFamily: "'Inter', sans-serif",
              maxWidth: "360px", margin: "0 auto 2rem",
              lineHeight: 1.7,
            }}>
              Research takes time. We are writing our first
              pieces now. Check back soon — or subscribe
              to be notified.
            </p>
            <Link href="/#contact" className="btn-primary">
              Get Notified
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────
// LARGE ARTICLE CARD
// ─────────────────────────────────────────
function ArticleCardLarge({ article }) {
  const colors = categoryColors[article.categorySlug] || categoryColors["product"];
  const icon = categoryIcons[article.categorySlug] || "📌";
  const hasCoverImage = Boolean(article.cover);

  return (
    <Link
      href={`/insights/${article.slug}`}
      style={{ textDecoration: "none" }}
    >
      <div style={{
        background: "#FFFFFF",
        border: "1px solid #E2EBF6",
        borderRadius: "1.5rem",
        overflow: "hidden",
        boxShadow: "0 2px 16px rgba(13,27,42,0.05)",
        display: "grid",
        gridTemplateColumns: "1fr",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}
        className="large-card"
      >
        {/* Cover */}
        <div style={{
          height: "220px",
          borderBottom: "1px solid #E2EBF6",
          display: "flex", alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          background: hasCoverImage
            ? "#D9E6F5"
            : `linear-gradient(135deg, ${colors.color}15 0%, rgba(21,101,192,0.06) 100%)`,
          ...(hasCoverImage
            ? {
                backgroundImage: `linear-gradient(135deg, rgba(13,27,42,0.16) 0%, rgba(21,101,192,0.08) 100%), url(${article.cover})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}),
        }}>
          {!hasCoverImage && (
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              backgroundImage: "radial-gradient(circle, rgba(21,101,192,0.05) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }} />
          )}

          {/* Read time */}
          <div style={{
            position: "absolute", top: "1rem", right: "1rem",
            background: "rgba(255,255,255,0.9)",
            border: "1px solid #E2EBF6",
            borderRadius: "9999px",
            padding: "0.25rem 0.75rem",
            fontSize: "0.65rem", fontWeight: 700,
            color: "#506A84",
            fontFamily: "'Inter', sans-serif",
            backdropFilter: "blur(8px)",
          }}>
            {article.readTime}
          </div>

          {/* Featured badge */}
          <div style={{
            position: "absolute", top: "1rem", left: "1rem",
            background: "linear-gradient(135deg, #00C9A7, #1565C0)",
            borderRadius: "9999px",
            padding: "0.25rem 0.75rem",
            fontSize: "0.62rem", fontWeight: 700,
            color: "white",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "0.06em",
          }}>
            FEATURED
          </div>

          {!hasCoverImage && (
            <div style={{
              width: "64px", height: "64px",
              borderRadius: "18px",
              background: "rgba(255,255,255,0.85)",
              border: `1px solid ${colors.border}`,
              display: "flex", alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              backdropFilter: "blur(8px)",
              position: "relative", zIndex: 1,
            }}>
              {icon}
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: "2rem" }}>
          {/* Category */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "0.2rem 0.75rem",
            borderRadius: "9999px",
            background: colors.bg,
            border: `1px solid ${colors.border}`,
            marginBottom: "1rem",
          }}>
            <span style={{
              fontSize: "0.65rem", fontWeight: 700,
              color: colors.color, letterSpacing: "0.06em",
              fontFamily: "'Inter', sans-serif",
            }}>
              {article.category.toUpperCase()}
            </span>
          </div>

          <h2 style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            fontWeight: 800, color: "#0D1B2A",
            lineHeight: 1.3, marginBottom: "0.875rem",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            {article.title}
          </h2>

          <p style={{
            fontSize: "0.9rem", color: "#506A84",
            lineHeight: 1.75, marginBottom: "1.25rem",
            fontFamily: "'Inter', sans-serif",
          }}>
            {article.summary}
          </p>

          {/* Tags */}
          <div style={{
            display: "flex", flexWrap: "wrap",
            gap: "0.375rem", marginBottom: "1.25rem",
          }}>
            {article.tags.map((tag) => (
              <span key={tag} style={{
                fontSize: "0.62rem", fontWeight: 600,
                padding: "0.15rem 0.5rem",
                borderRadius: "9999px",
                background: "#F4F9FF",
                border: "1px solid #E2EBF6",
                color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
              }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "1.25rem",
            borderTop: "1px solid #F4F9FF",
          }}>
            <div style={{
              display: "flex", alignItems: "center", gap: "0.5rem",
            }}>
              <div style={{
                width: "28px", height: "28px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                display: "flex", alignItems: "center",
                justifyContent: "center",
                fontSize: "11px", fontWeight: 800, color: "white",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                flexShrink: 0,
              }}>
                P
              </div>
              <div>
                <div style={{
                  fontSize: "0.72rem", fontWeight: 600,
                  color: "#2C3E50",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {article.author}
                </div>
                <div style={{
                  fontSize: "0.65rem", color: "#8BA8C8",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {article.publishedAt}
                </div>
              </div>
            </div>

            <div style={{
              display: "flex", alignItems: "center",
              gap: "0.375rem",
              fontSize: "0.8rem", fontWeight: 700,
              color: "#1565C0",
              fontFamily: "'Inter', sans-serif",
            }}>
              Read
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .large-card {
            grid-template-columns: 340px 1fr !important;
          }
          .large-card > div:first-child {
            height: 100% !important;
          }
        }
      `}</style>
    </Link>
  );
}

// ─────────────────────────────────────────
// REGULAR ARTICLE CARD
// ─────────────────────────────────────────
function ArticleCard({ article, index }) {
  const colors = categoryColors[article.categorySlug] || categoryColors["product"];
  const icon = categoryIcons[article.categorySlug] || "📌";
  const hasCoverImage = Boolean(article.cover);

  return (
    <Link
      href={`/insights/${article.slug}`}
      style={{ textDecoration: "none" }}
    >
      <div style={{
        background: "#FFFFFF",
        border: "1px solid #E2EBF6",
        borderRadius: "1.25rem",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
        height: "100%",
        transition: "all 0.3s ease",
        cursor: "pointer",
      }}>
        {/* Cover */}
        <div style={{
          height: "140px",
          borderBottom: "1px solid #E2EBF6",
          display: "flex", alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          background: hasCoverImage
            ? "#D9E6F5"
            : `linear-gradient(135deg, ${colors.color}12 0%, rgba(21,101,192,0.06) 100%)`,
          ...(hasCoverImage
            ? {
                backgroundImage: `linear-gradient(135deg, rgba(13,27,42,0.16) 0%, rgba(21,101,192,0.08) 100%), url(${article.cover})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}),
        }}>
          {!hasCoverImage && (
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              backgroundImage: "radial-gradient(circle, rgba(21,101,192,0.04) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }} />
          )}

          <div style={{
            position: "absolute", top: "0.75rem", right: "0.75rem",
            background: "rgba(255,255,255,0.9)",
            border: "1px solid #E2EBF6",
            borderRadius: "9999px",
            padding: "0.2rem 0.625rem",
            fontSize: "0.62rem", fontWeight: 700,
            color: "#506A84",
            fontFamily: "'Inter', sans-serif",
            backdropFilter: "blur(8px)",
          }}>
            {article.readTime}
          </div>

          {!hasCoverImage && (
            <div style={{
              width: "48px", height: "48px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.85)",
              border: `1px solid ${colors.border}`,
              display: "flex", alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              backdropFilter: "blur(8px)",
              position: "relative", zIndex: 1,
            }}>
              {icon}
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          flex: 1,
        }}>
          {/* Category */}
          <div style={{
            display: "inline-flex", width: "fit-content",
            alignItems: "center",
            padding: "0.2rem 0.75rem",
            borderRadius: "9999px",
            background: colors.bg,
            border: `1px solid ${colors.border}`,
          }}>
            <span style={{
              fontSize: "0.62rem", fontWeight: 700,
              color: colors.color, letterSpacing: "0.06em",
              fontFamily: "'Inter', sans-serif",
            }}>
              {article.category.toUpperCase()}
            </span>
          </div>

          {/* Title */}
          <h3 style={{
            fontSize: "0.95rem", fontWeight: 700,
            color: "#0D1B2A", lineHeight: 1.4,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            flex: 1,
          }}>
            {article.title}
          </h3>

          {/* Summary */}
          <p style={{
            fontSize: "0.8rem", color: "#506A84",
            lineHeight: 1.7,
            fontFamily: "'Inter', sans-serif",
          }}>
            {article.summary}
          </p>

          {/* Tags */}
          <div style={{
            display: "flex", flexWrap: "wrap", gap: "0.375rem",
          }}>
            {article.tags.slice(0, 2).map((tag) => (
              <span key={tag} style={{
                fontSize: "0.58rem", fontWeight: 600,
                padding: "0.15rem 0.5rem",
                borderRadius: "9999px",
                background: "#F4F9FF",
                border: "1px solid #E2EBF6",
                color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
              }}>
                #{tag}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, #C5D8EF, transparent)",
          }} />

          {/* Footer */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <div style={{
              fontSize: "0.65rem", color: "#8BA8C8",
              fontFamily: "'Inter', sans-serif",
            }}>
              {article.publishedAt}
            </div>
            <div style={{
              display: "flex", alignItems: "center",
              gap: "0.25rem",
              fontSize: "0.75rem", fontWeight: 700,
              color: "#1565C0",
              fontFamily: "'Inter', sans-serif",
            }}>
              Read
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2.5"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}