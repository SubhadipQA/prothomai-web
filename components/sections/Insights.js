"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { insights, categories } from "@/lib/constants";

const categoryColors = {
  "parking-industry": { bg: "#EBF4FF", color: "#1565C0", border: "#BDD2FF" },
  "urban-mobility":   { bg: "rgba(0,201,167,0.08)", color: "#00A886", border: "rgba(0,201,167,0.2)" },
  "product":          { bg: "rgba(30,136,229,0.08)", color: "#1E88E5", border: "rgba(30,136,229,0.2)" },
  "company":          { bg: "rgba(156,39,176,0.08)", color: "#7B1FA2", border: "rgba(156,39,176,0.2)" },
  "smart-cities":     { bg: "rgba(0,188,212,0.08)", color: "#00BCD4", border: "rgba(0,188,212,0.2)" },
};

function InsightCard({ article, index }) {
  const colors = categoryColors[article.categorySlug] || categoryColors["product"];
  const hasCoverImage = Boolean(article.cover);

  return (
    <div
      style={{
        background: "#FFFFFF",
        border: "1px solid #E2EBF6",
        borderRadius: "1.25rem",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
        cursor: "default",
      }}
    >
      {/* Cover */}
      <div style={{
        height: "160px",
        borderBottom: "1px solid #E2EBF6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        background: hasCoverImage
          ? "#D9E6F5"
          : `linear-gradient(135deg, ${colors.color}15 0%, rgba(21,101,192,0.08) 100%)`,
        ...(hasCoverImage
          ? {
              backgroundImage: `linear-gradient(135deg, rgba(13,27,42,0.16) 0%, rgba(21,101,192,0.08) 100%), url(${article.cover})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}),
      }}>
        {!hasCoverImage && (
          <>
            {/* Pattern inside cover */}
            <div style={{
              position: "absolute", inset: 0, pointerEvents: "none",
              backgroundImage: "radial-gradient(circle, rgba(21,101,192,0.06) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }} />

            {/* Category icon placeholder */}
            <div style={{
              width: "48px", height: "48px",
              borderRadius: "14px",
              background: "rgba(255,255,255,0.8)",
              border: `1px solid ${colors.border}`,
              display: "flex", alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              backdropFilter: "blur(8px)",
              position: "relative", zIndex: 1,
            }}>
              {article.categorySlug === "parking-industry" ? "🅿️"
                : article.categorySlug === "urban-mobility" ? "🏙️"
                : article.categorySlug === "company" ? "🔬"
                : article.categorySlug === "product" ? "⚙️"
                : "🌆"}
            </div>
          </>
        )}

        {/* Read time pill */}
        <div style={{
          position: "absolute", top: "1rem", right: "1rem",
          background: "rgba(255,255,255,0.9)",
          border: "1px solid #E2EBF6",
          borderRadius: "9999px",
          padding: "0.25rem 0.75rem",
          fontSize: "0.65rem",
          fontWeight: 700,
          color: "#506A84",
          fontFamily: "'Inter', sans-serif",
          backdropFilter: "blur(8px)",
          zIndex: 1,
        }}>
          {article.readTime}
        </div>
      </div>

      {/* Content */}
      <div style={{
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        flex: 1,
      }}>
        {/* Category tag */}
        <div style={{
          display: "inline-flex",
          width: "fit-content",
          alignItems: "center",
          padding: "0.2rem 0.75rem",
          borderRadius: "9999px",
          background: colors.bg,
          border: `1px solid ${colors.border}`,
        }}>
          <span style={{
            fontSize: "0.65rem",
            fontWeight: 700,
            color: colors.color,
            letterSpacing: "0.06em",
            fontFamily: "'Inter', sans-serif",
          }}>
            {article.category.toUpperCase()}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: "1rem",
          fontWeight: 700,
          lineHeight: 1.4,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          flex: 1,
        }}>
          <Link
            href={`/insights/${article.slug}`}
            style={{
              color: "#0D1B2A",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#1565C0";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#0D1B2A";
            }}
          >
            {article.title}
          </Link>
        </h3>

        {/* Summary */}
        <p style={{
          fontSize: "0.82rem",
          color: "#506A84",
          lineHeight: 1.7,
          fontFamily: "'Inter', sans-serif",
        }}>
          {article.summary}
        </p>

        {/* Tags */}
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.375rem",
        }}>
          {article.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "0.6rem",
                fontWeight: 600,
                padding: "0.15rem 0.5rem",
                borderRadius: "9999px",
                background: "#F4F9FF",
                border: "1px solid #E2EBF6",
                color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-gradient" />

        {/* Footer */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: "0.5rem",
          }}>
            <div style={{
              width: "24px", height: "24px",
              borderRadius: "9999px",
              background: "linear-gradient(135deg, #00C9A7, #1565C0)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "10px", fontWeight: 800, color: "white",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              flexShrink: 0,
            }}>
              P
            </div>
            <div>
              <div style={{
                fontSize: "0.68rem", fontWeight: 600,
                color: "#2C3E50",
                fontFamily: "'Inter', sans-serif",
              }}>
                {article.author}
              </div>
              <div style={{
                fontSize: "0.62rem", color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
              }}>
                {article.publishedAt}
              </div>
            </div>
          </div>

          <Link
            href={`/insights/${article.slug}`}
            style={{
              display: "flex", alignItems: "center", gap: "0.25rem",
              fontSize: "0.75rem", fontWeight: 700,
              color: "#1565C0",
              fontFamily: "'Inter', sans-serif",
              textDecoration: "none",
              transition: "gap 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#00BCD4";
              e.currentTarget.style.gap = "0.5rem";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#1565C0";
              e.currentTarget.style.gap = "0.25rem";
            }}
          >
            Read
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Insights() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target
            .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
            .forEach((element) => {
              element.classList.add("visible");
            });
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="insights"
      ref={sectionRef}
      style={{
        background: "#FFFFFF",
        borderTop: "1px solid #E2EBF6",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow */}
      <div style={{
        position: "absolute",
        top: "-60px", right: "-60px",
        width: "400px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(21,101,192,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap section-pad">

        {/* ── Header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginBottom: "3rem",
          }}
        >
          <div>
            <span className="section-label">Insights</span>
            <h2 className="section-heading">
              Research &{" "}
              <span style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                findings.
              </span>
            </h2>
            <p className="section-sub">
              We publish what we learn — from the field, from building
              and from watching how Indian cities actually work.
            </p>
          </div>

          <Link
            href="/insights"
            className="btn-ghost"
            style={{ flexShrink: 0, alignSelf: "flex-start", marginTop: "3rem" }}
          >
            All Insights
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* ── Category filters ── */}
        <div style={{
          display: "flex",
          gap: "0.5rem",
          flexWrap: "wrap",
          marginBottom: "2.5rem",
        }}>
          <div style={{
            padding: "0.3rem 0.875rem",
            borderRadius: "9999px",
            background: "#0D1B2A",
            border: "1px solid #0D1B2A",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: "white",
            fontFamily: "'Inter', sans-serif",
            cursor: "pointer",
          }}>
            All
          </div>
          {categories.map((cat) => {
            const colors = categoryColors[cat.slug] || categoryColors["product"];
            return (
              <Link
                key={cat.slug}
                href={`/insights/category/${cat.slug}`}
                style={{
                  padding: "0.3rem 0.875rem",
                  borderRadius: "9999px",
                  background: "#F4F9FF",
                  border: "1px solid #E2EBF6",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  color: "#506A84",
                  fontFamily: "'Inter', sans-serif",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = colors.bg;
                  e.currentTarget.style.borderColor = colors.border;
                  e.currentTarget.style.color = colors.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#F4F9FF";
                  e.currentTarget.style.borderColor = "#E2EBF6";
                  e.currentTarget.style.color = "#506A84";
                }}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>

        {/* ── Article Cards ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
          marginBottom: "3rem",
        }}>
          {insights.map((article, i) => (
            <InsightCard key={article.slug} article={article} index={i} />
          ))}
        </div>

        {/* ── Newsletter strip ── */}
        <div style={{
          background: "#F4F9FF",
          border: "1px solid #E2EBF6",
          borderRadius: "1.5rem",
          padding: "2.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
          position: "relative",
          overflow: "hidden",
          display: "none",
        }}>
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "3px",
            background: "linear-gradient(90deg, #00C9A7, #1565C0)",
          }} />

          <div>
            <div style={{
              fontSize: "1rem", fontWeight: 700,
              color: "#0D1B2A", marginBottom: "0.375rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Get our research in your inbox.
            </div>
            <div style={{
              fontSize: "0.82rem", color: "#506A84",
              fontFamily: "'Inter', sans-serif",
            }}>
              No marketing. No promotions. Just thinking.
            </div>
          </div>

          <div style={{
            display: "flex", gap: "0.625rem",
            flexWrap: "wrap",
          }}>
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                padding: "0.75rem 1.25rem",
                borderRadius: "0.75rem",
                border: "1.5px solid #C5D8EF",
                background: "#FFFFFF",
                fontSize: "0.875rem",
                color: "#0D1B2A",
                fontFamily: "'Inter', sans-serif",
                outline: "none",
                width: "220px",
                transition: "border-color 0.2s ease",
              }}
              onFocus={(e) => e.target.style.borderColor = "#1565C0"}
              onBlur={(e) => e.target.style.borderColor = "#C5D8EF"}
            />
            <button className="btn-primary">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}