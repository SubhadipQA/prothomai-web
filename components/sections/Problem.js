"use client";

import { useEffect, useRef } from "react";

const problems = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
    title: "Paper registers everywhere",
    desc: "Entry, exit and collections tracked in notebooks. Data lost overnight. No history. No proof.",
    color: "#F57F17",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    title: "Owner has zero visibility",
    desc: "No idea how much was collected today. No idea which staff collected what. Revenue is a guess.",
    color: "#C0392B",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Staff accountability is zero",
    desc: "No way to know who handled which vehicle. Cash goes missing. No audit trail. No accountability.",
    color: "#C0392B",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    title: "Monthly passes in notebooks",
    desc: "Pass holders tracked manually. Staff forgets who has a pass. Customers pay twice. Revenue leaks.",
    color: "#F57F17",
  },
  {
    icon: (
      <span style={{ fontSize: "20px", fontWeight: 800, lineHeight: 1 }}>₹</span>
    ),
    title: "Revenue settlement is guesswork",
    desc: "Counting cash at day end. No zone breakdown. No record of what settled and what is pending.",
    color: "#C0392B",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    title: "Drivers circle for 20 minutes",
    desc: "No way to know where parking is available. No information. No booking. Pure luck every time.",
    color: "#F57F17",
  },
];

const stats = [
  {
    value: "₹800Cr+",
    label: "Lost annually to untracked parking revenue",
    color: "#C0392B",
  },
  {
    value: "90%",
    label: "Parking zones still on paper registers",
    color: "#F57F17",
  },
  {
    value: "20 min",
    label: "Average time lost searching for parking in metros",
    color: "#C0392B",
  },
  {
    value: "0",
    label: "Organized parking marketplace in India today",
    color: "#F57F17",
  },
];

export default function Problem() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const revealSection = (section) => {
      section
        .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
        .forEach((element) => {
          element.classList.add("visible");
        });
    };

    const isInViewport = (element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < viewportHeight * 0.9 && rect.bottom > viewportHeight * 0.1;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealSection(entry.target);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);

      if (isInViewport(sectionRef.current)) {
        revealSection(sectionRef.current);
        observer.unobserve(sectionRef.current);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealCard = (card) => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    };

    const isInViewport = (element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < viewportHeight * 0.9 && rect.bottom > viewportHeight * 0.1;
    };

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealCard(entry.target);
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cardsRef.current.forEach((card) => {
      if (card) {
        cardObserver.observe(card);

        if (isInViewport(card)) {
          revealCard(card);
          cardObserver.unobserve(card);
        }
      }
    });
    return () => cardObserver.disconnect();
  }, []);

  return (
    <section
      id="problem"
      ref={sectionRef}
      style={{
        background: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid #E2EBF6",
      }}
    >
      {/* Subtle red glow top left */}
      <div style={{
        position: "absolute",
        top: "-80px", left: "-80px",
        width: "400px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(circle, rgba(192,57,43,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap section-pad">

        {/* ── Header ── */}
        <div
          className="reveal"
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span className="section-label">The Problem</span>
          <h2 className="section-heading">
            Parking in Indian cities{" "}
            <span style={{
              background: "linear-gradient(135deg, #C0392B, #F57F17)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              is broken.
            </span>
          </h2>
          <p className="section-sub" style={{ margin: "1rem auto 0", textAlign: "center" }}>
            From the owner who cannot track daily revenue to the driver
            who circles for 20 minutes — both sides face the same root
            problem. Nobody organized the system.
          </p>
        </div>

        {/* ── Problem Cards ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
          marginBottom: "4rem",
        }}>
          {problems.map((p, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              style={{
                background: "#FFFFFF",
                border: "1px solid #E2EBF6",
                borderRadius: "1.25rem",
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
                opacity: 0,
                transform: "translateY(24px)",
                transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
                boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = `${p.color}40`;
                el.style.transform = "translateY(-4px)";
                el.style.boxShadow = `0 12px 32px ${p.color}12`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "#E2EBF6";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "0 2px 12px rgba(13,27,42,0.04)";
              }}
            >
              {/* Icon */}
              <div style={{
                width: "44px", height: "44px",
                borderRadius: "12px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: `${p.color}10`,
                border: `1px solid ${p.color}25`,
                color: p.color,
                flexShrink: 0,
              }}>
                {p.icon}
              </div>

              {/* Text */}
              <div>
                <div style={{
                  fontSize: "0.95rem",
                  fontWeight: 700,
                  color: "#0D1B2A",
                  marginBottom: "0.4rem",
                  lineHeight: 1.3,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {p.title}
                </div>
                <div style={{
                  fontSize: "0.85rem",
                  color: "#506A84",
                  lineHeight: 1.7,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {p.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Stat Strip ── */}
        <div style={{
          background: "#0D1B2A",
          borderRadius: "1.5rem",
          padding: "2.5rem 2rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "2rem",
          position: "relative",
          overflow: "hidden",
          marginBottom: "3rem",
        }}>
          {/* dot pattern inside dark strip */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }} />

          {/* gradient top border */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "3px",
            background: "linear-gradient(90deg, #C0392B, #F57F17, #C0392B)",
          }} />

          {stats.map((s, i) => (
            <div key={i} style={{ position: "relative", zIndex: 1 }}>
              <div style={{
                fontFamily: "'Space Grotesk', monospace",
                fontSize: "2rem",
                fontWeight: 700,
                color: s.color,
                letterSpacing: "-1px",
                marginBottom: "0.4rem",
                lineHeight: 1,
              }}>
                {s.value}
              </div>
              <div style={{
                fontSize: "0.8rem",
                color: "#8BA8C8",
                lineHeight: 1.6,
                fontFamily: "'Inter', sans-serif",
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── Bridge to solution ── */}
        <div style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.25rem",
        }}>
          <p style={{
            fontSize: "1.1rem",
            color: "#506A84",
            maxWidth: "480px",
            lineHeight: 1.75,
            fontFamily: "'Inter', sans-serif",
          }}>
            This is exactly the gap Prothom Analytica set out to close.
          </p>
          <a href="#products" className="btn-ghost">
            See what we built
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}