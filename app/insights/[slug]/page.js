import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { insights } from "@/lib/constants";

const categoryColors = {
  "parking-industry": { bg: "#EBF4FF", color: "#1565C0", border: "#BDD2FF" },
  "urban-mobility":   { bg: "rgba(0,201,167,0.08)", color: "#00A886", border: "rgba(0,201,167,0.2)" },
  "product":          { bg: "rgba(30,136,229,0.08)", color: "#1E88E5", border: "rgba(30,136,229,0.2)" },
  "company":          { bg: "rgba(156,39,176,0.08)", color: "#7B1FA2", border: "rgba(156,39,176,0.2)" },
  "smart-cities":     { bg: "rgba(0,188,212,0.08)", color: "#00BCD4", border: "rgba(0,188,212,0.2)" },
};

const categoryIcons = {
  "parking-industry": "🅿️",
  "urban-mobility":   "🏙️",
  "product":          "⚙️",
  "company":          "🔬",
  "smart-cities":     "🌆",
};

// Article content — add full content per slug here
const articleContent = {
  "why-india-parking-revenue-is-invisible": {
    intro: `Every day, across thousands of parking zones in India, cash changes hands. Vehicles enter. Vehicles exit. Attendants collect. And at the end of the day — nobody knows exactly how much was collected, by whom, or whether any of it was lost along the way.`,
    sections: [
      {
        heading: "The scale of the problem",
        body: `India has an estimated 2 crore registered vehicles adding to its roads every year. Urban parking demand in major cities is growing faster than supply. And yet, most parking zones — from roadside government-authorized bays to private compound lots — operate with the same system they used twenty years ago: a register, a pen and a human attendant with no accountability layer above them.`,
      },
      {
        heading: "Why revenue stays invisible",
        body: `The core problem is not dishonesty — though that exists. The core problem is that there is no system that makes revenue visible in the first place. When a vehicle enters and pays ₹30 in cash, that transaction exists only in the memory of the attendant and a tick mark in a notebook. There is no timestamp. No vehicle record. No link to an owner's dashboard.`,
      },
      {
        heading: "What happens at the end of the day",
        body: `Most parking zone owners reconcile their day's revenue by calling their attendant and asking how much was collected. The attendant counts the cash in hand and gives a number. The owner has no way to verify this number against anything — no entry logs, no exit records, no payment receipts. Revenue is whatever the attendant says it is.`,
      },
      {
        heading: "The monthly pass problem",
        body: `Monthly pass holders make this worse. In most zones, passes are tracked in a separate notebook — sometimes a WhatsApp message, sometimes just memory. When a pass holder enters, the attendant either remembers their face or checks the notebook. Passes frequently go untracked. Pass revenue — which should be the most predictable income for an owner — becomes one of the largest sources of leakage.`,
      },
      {
        heading: "What this means at scale",
        body: `Across India's urban parking zones, conservative estimates suggest that untracked revenue runs into hundreds of crores annually. This is not money being stolen in dramatic ways — it is money leaking through the absence of any system at all. No digital trail. No reconciliation. No accountability. Just a notebook and a phone call at the end of the day.`,
      },
      {
        heading: "What organized parking looks like",
        body: `When a parking zone moves to a digital system, the change is immediate and visible. Every vehicle entry creates a record. Duration is calculated automatically. Cash collected is logged against the session. Monthly passes are stored digitally and checked automatically on entry. The owner sees all of this in real time — not at the end of the day, not after a phone call, but as it happens.`,
      },
      {
        heading: "Why we built YPark",
        body: `This is the gap YPark was built to close. Not because the technology is interesting — but because the problem is real, measurable and affecting real people every day. Parking zone owners losing revenue they cannot see. Ground staff operating without accountability. And a city-level traffic problem that gets worse every year because parking is not organized enough to be managed.`,
      },
    ],
    closing: `Organized parking is not a luxury. It is infrastructure. And infrastructure needs systems.`,
  },
  "govt-authorized-vs-private-parking": {
    intro: `When most people think about parking, they imagine a lot — a fenced compound, numbered bays, a barrier at the entrance. But in India, the more common parking experience is a roadside stretch managed by an attendant with a notebook, operating under a government lease or municipal authorization. These two environments — government authorized street bays and private enclosed lots — are fundamentally different operations. And most software treats them as the same thing. That is the problem.`,
    sections: [
      {
        heading: "What government authorized parking actually means",
        body: `Government authorized parking — what we call ON-ROAD zones — are stretches of road or pavement that municipal corporations or state governments have designated as legal parking areas. These are often leased to operators or managed by government-appointed staff. They are open areas. Vehicles park anywhere in the stretch. There are no numbered bays. No barriers. No entry gate.`,
      },
      {
        heading: "What private parking actually means",
        body: `Private parking — what we call OFF-ROAD zones — is enclosed or privately owned space. Building basements. Compound parking for residential societies. Mall parking. Hospital lots. These spaces often have numbered bays, controlled entry points and the ability to assign specific spots to specific vehicles or pass holders.`,
      },
      {
        heading: "Why they need completely different systems",
        body: `The operational differences between these two zone types are fundamental, not cosmetic. In a government authorized zone, you cannot assign a specific spot to a customer — there are no spots, just a stretch of road. Monthly pass holders get zone-wide access, not a dedicated bay. Advance booking is not possible or meaningful. The system needs to track vehicle presence, duration and payment — nothing more.`,
      },
      {
        heading: "What most software gets wrong",
        body: `Most parking management software is designed for enclosed, private lots. It assumes numbered bays. It assumes controlled entry. It assumes the ability to assign specific spots. When you try to use this software for a government authorized roadside zone, you end up with a system that is fighting the reality of how that zone actually works. Fields that do not apply. Features that cannot be used. A user interface that assumes a world that does not exist.`,
      },
      {
        heading: "The YPark approach",
        body: `YPark was designed from the ground up to handle both zone types correctly. When a parking owner registers a government authorized zone, the system automatically configures itself for open-area operation — no slot assignment, no advance booking, zone-wide monthly passes. When an owner registers a private lot, the full feature set becomes available — numbered bays, slot assignment, advance reservations, dedicated monthly pass bays.`,
      },
      {
        heading: "Why this distinction matters for India specifically",
        body: `India's parking landscape is dominated by government authorized street bays in urban areas — particularly in older city centres, market areas and tourist zones. Any platform that ignores this reality is ignoring the majority of India's parking operators. Getting this distinction right was not a product decision — it was a research finding. We spent months in the field before we wrote the first line of code, and this was one of the clearest things we found.`,
      },
    ],
    closing: `Two zone types. One platform. Built to understand the difference from day one.`,
  },
  "what-ground-research-taught-us-about-parking": {
    intro: `Before YPark had a single line of code, it had weeks of conversations. With parking attendants. With zone owners. With building managers. With daily commuters. With municipal corporation staff. This is what we found — and why it changed how we thought about the problem entirely.`,
    sections: [
      {
        heading: "We started with the wrong assumption",
        body: `Our first assumption was that parking owners wanted technology. They did not. What they wanted was peace of mind. They wanted to know, at any point during the day, how much money had been collected and whether everything was in order. Technology was not the goal — visibility was. We had to completely rethink what we were building.`,
      },
      {
        heading: "The notebook is not the problem",
        body: `We spent a lot of time early on thinking about replacing the notebook. But the notebook is not the problem. The notebook is a symptom. The real problem is that the notebook creates no accountability layer — what is written in it cannot be verified, cannot be queried and cannot be seen by anyone who was not physically present when the entry was made.`,
      },
      {
        heading: "What operators actually fear",
        body: `The most consistent thing we heard from parking zone owners across every city was a variation of the same fear: "I don't know if I'm being cheated." Not a dramatic accusation — just a quiet, persistent uncertainty. How much was really collected today? Did that monthly pass holder pay this month? Did that vehicle actually enter or is this a made-up entry? These questions had no answers in any system they were using.`,
      },
      {
        heading: "Ground staff are not the villains",
        body: `It would be easy to frame this as a story about dishonest attendants. That is the wrong frame. Most ground staff are operating in a system with no structure — no check-in, no check-out, no receipt, no verification. In the absence of structure, even well-intentioned people make mistakes that cannot be corrected. The solution is not surveillance — it is structure.`,
      },
      {
        heading: "The monthly pass insight",
        body: `One of the most surprising findings was how broken monthly pass management was in almost every zone we studied. In one zone, the attendant kept pass holder names in a WhatsApp note on his phone. In another, the owner had a printed list from six months ago that had never been updated. Pass holders were entering without anyone verifying their status. Some were paying. Some were not. Nobody knew the difference.`,
      },
      {
        heading: "What this told us about the product",
        body: `The research told us three things very clearly. First: the product had to work with minimal input from ground staff — because the simpler it was to log an entry, the more likely it would actually be used. Second: the owner's view had to be real-time, not end-of-day — because the anxiety of not knowing was the primary pain point. Third: monthly passes had to be automated — because manual pass tracking was universally broken, in every zone, in every city.`,
      },
    ],
    closing: `We spent months in the field because that is the only way to build something that actually works. Not for a demo. For a parking attendant in Bhubaneswar at 8am on a Monday.`,
  },
};

export async function generateStaticParams() {
  return insights.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: article.cover ? [article.cover] : undefined,
    },
  };
}

export default async function InsightPage({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();

  const content = articleContent[article.slug];
  const colors = categoryColors[article.categorySlug] || categoryColors.product;
  const icon = categoryIcons[article.categorySlug] || "📌";
  const related = insights.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <main>
      <Navbar />
      <ArticleHero article={article} colors={colors} icon={icon} />
      <ArticleBody article={article} content={content} colors={colors} />
      <RelatedArticles related={related} />
      <Footer />
    </main>
  );
}

function ArticleHero({ article, colors, icon }) {
  const hasCoverImage = Boolean(article.cover);

  return (
    <section style={{
      background: "#FFFFFF",
      paddingTop: "9rem",
      paddingBottom: "4rem",
      borderBottom: "1px solid #E2EBF6",
      position: "relative",
      overflow: "hidden",
    }}>
      <div
        className="grid-pattern"
        style={{
          position: "absolute", inset: 0,
          pointerEvents: "none", opacity: 0.4,
        }}
      />

      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, height: "300px",
        background: "linear-gradient(180deg, #EBF4FF 0%, transparent 100%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap" style={{ position: "relative", zIndex: 1 }}>
        <div style={{
          display: "flex", alignItems: "center",
          gap: "0.5rem", marginBottom: "2.5rem",
          flexWrap: "wrap",
        }}>
          <Link href="/" style={{
            fontSize: "0.75rem", color: "#8BA8C8",
            fontFamily: "'Inter', sans-serif",
            textDecoration: "none", fontWeight: 500,
          }}>
            Home
          </Link>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#C5D8EF" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <Link href="/insights" style={{
            fontSize: "0.75rem", color: "#8BA8C8",
            fontFamily: "'Inter', sans-serif",
            textDecoration: "none", fontWeight: 500,
          }}>
            Insights
          </Link>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="#C5D8EF" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
          <Link
            href={`/insights/category/${article.categorySlug}`}
            style={{
              fontSize: "0.75rem", color: "#8BA8C8",
              fontFamily: "'Inter', sans-serif",
              textDecoration: "none", fontWeight: 500,
            }}
          >
            {article.category}
          </Link>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          alignItems: "start",
        }} className="article-hero-grid">
          <div style={{ maxWidth: "680px" }}>
            <Link
              href={`/insights/category/${article.categorySlug}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.375rem",
                padding: "0.3rem 0.875rem",
                borderRadius: "9999px",
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                marginBottom: "1.5rem",
                textDecoration: "none",
              }}
            >
              <span>{icon}</span>
              <span style={{
                fontSize: "0.68rem", fontWeight: 700,
                color: colors.color, letterSpacing: "0.06em",
                fontFamily: "'Inter', sans-serif",
              }}>
                {article.category.toUpperCase()}
              </span>
            </Link>

            <h1 style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.5px",
              color: "#0D1B2A",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              marginBottom: "1.25rem",
            }}>
              {article.title}
            </h1>

            <p style={{
              fontSize: "1.05rem",
              color: "#506A84",
              lineHeight: 1.8,
              fontFamily: "'Inter', sans-serif",
              marginBottom: "2rem",
              maxWidth: "560px",
            }}>
              {article.summary}
            </p>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              flexWrap: "wrap",
              paddingTop: "1.25rem",
              borderTop: "1px solid #E2EBF6",
            }}>
              <div style={{
                display: "flex", alignItems: "center", gap: "0.5rem",
              }}>
                <div style={{
                  width: "32px", height: "32px",
                  borderRadius: "9999px",
                  background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "12px", fontWeight: 800, color: "white",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  flexShrink: 0,
                }}>
                  P
                </div>
                <div>
                  <div style={{
                    fontSize: "0.78rem", fontWeight: 700,
                    color: "#0D1B2A",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    {article.author}
                  </div>
                  <div style={{
                    fontSize: "0.65rem", color: "#8BA8C8",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Prothom Analytica India
                  </div>
                </div>
              </div>

              <div style={{ width: "1px", height: "32px", background: "#E2EBF6" }} />

              <div>
                <div style={{
                  fontSize: "0.65rem", color: "#8BA8C8",
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: "0.1rem",
                }}>
                  Published
                </div>
                <div style={{
                  fontSize: "0.78rem", fontWeight: 600,
                  color: "#506A84",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {article.publishedAt}
                </div>
              </div>

              <div style={{ width: "1px", height: "32px", background: "#E2EBF6" }} />

              <div>
                <div style={{
                  fontSize: "0.65rem", color: "#8BA8C8",
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: "0.1rem",
                }}>
                  Read time
                </div>
                <div style={{
                  fontSize: "0.78rem", fontWeight: 600,
                  color: "#506A84",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {article.readTime}
                </div>
              </div>
            </div>
          </div>

          <div style={{
            background: "#FFFFFF",
            border: "1px solid #E2EBF6",
            borderRadius: "1.5rem",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(13,27,42,0.06)",
            minHeight: "320px",
            position: "relative",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: "4px",
              background: `linear-gradient(90deg, ${colors.color}, #1565C0)`,
              zIndex: 2,
            }} />
            <div style={{
              height: "100%",
              minHeight: "320px",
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
                    backgroundImage: `linear-gradient(135deg, rgba(13,27,42,0.18) 0%, rgba(21,101,192,0.08) 100%), url(${article.cover})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : {}),
            }}>
              {!hasCoverImage && (
                <>
                  <div style={{
                    position: "absolute", inset: 0, pointerEvents: "none",
                    backgroundImage: "radial-gradient(circle, rgba(21,101,192,0.05) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }} />
                  <div style={{
                    width: "72px", height: "72px",
                    borderRadius: "20px",
                    background: "rgba(255,255,255,0.88)",
                    border: `1px solid ${colors.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "2.25rem",
                    backdropFilter: "blur(8px)",
                    position: "relative", zIndex: 1,
                  }}>
                    {icon}
                  </div>
                </>
              )}

              <div style={{
                position: "absolute", top: "1rem", right: "1rem",
                background: "rgba(255,255,255,0.9)",
                border: "1px solid #E2EBF6",
                borderRadius: "9999px",
                padding: "0.3rem 0.75rem",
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
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .article-hero-grid {
            grid-template-columns: 1fr 360px !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────
// ARTICLE BODY
// ─────────────────────────────────────────
function ArticleBody({ article, content, colors }) {
  if (!content) {
    return (
      <section style={{
        background: "#FFFFFF",
        padding: "5rem 0",
        borderBottom: "1px solid #E2EBF6",
      }}>
        <div className="section-wrap" style={{ maxWidth: "720px" }}>
          <div style={{
            textAlign: "center", padding: "4rem 2rem",
            background: "#F4F9FF",
            border: "1px solid #E2EBF6",
            borderRadius: "1.5rem",
          }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>✍️</div>
            <h3 style={{
              fontSize: "1.1rem", fontWeight: 700,
              color: "#0D1B2A", marginBottom: "0.625rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Full article coming soon.
            </h3>
            <p style={{
              fontSize: "0.85rem", color: "#506A84",
              fontFamily: "'Inter', sans-serif",
              lineHeight: 1.7,
            }}>
              We are finishing this piece. Subscribe to be notified
              when it publishes.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{
      background: "#FFFFFF",
      padding: "5rem 0",
      borderBottom: "1px solid #E2EBF6",
    }}>
      <div className="section-wrap">
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "3rem",
          alignItems: "start",
        }}
          className="article-body-grid"
        >
          {/* Article content */}
          <div style={{ maxWidth: "680px" }}>

            {/* Intro */}
            <p style={{
              fontSize: "1.1rem",
              color: "#2C3E50",
              lineHeight: 1.9,
              fontFamily: "'Inter', sans-serif",
              marginBottom: "2.5rem",
              borderLeft: `4px solid ${colors.color}`,
              paddingLeft: "1.5rem",
              fontWeight: 500,
            }}>
              {content.intro}
            </p>

            {/* Sections */}
            {content.sections.map((section, i) => (
              <div key={i} style={{ marginBottom: "2.5rem" }}>
                <h2 style={{
                  fontSize: "1.2rem", fontWeight: 800,
                  color: "#0D1B2A", marginBottom: "1rem",
                  lineHeight: 1.3,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {section.heading}
                </h2>
                <p style={{
                  fontSize: "0.975rem",
                  color: "#2C3E50",
                  lineHeight: 1.9,
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {section.body}
                </p>
              </div>
            ))}

            {/* Closing */}
            <div style={{
              background: "#0D1B2A",
              borderRadius: "1.25rem",
              padding: "2rem",
              marginTop: "3rem",
              position: "relative",
              overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "3px",
                background: `linear-gradient(90deg, ${colors.color}, #1565C0)`,
              }} />
              <p style={{
                fontSize: "1rem", fontWeight: 700,
                color: "#E8F4FD", lineHeight: 1.6,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontStyle: "italic",
              }}>
                &quot;{content.closing}&quot;
              </p>
              <div style={{
                fontSize: "0.72rem", color: "#506A84",
                fontFamily: "'Inter', sans-serif",
                marginTop: "0.75rem",
              }}>
                — Prothom Analytica India
              </div>
            </div>

            {/* Tags at bottom */}
            <div style={{
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "1px solid #E2EBF6",
            }}>
              <div style={{
                fontSize: "0.65rem", fontWeight: 700,
                color: "#8BA8C8", letterSpacing: "0.12em",
                textTransform: "uppercase", marginBottom: "0.875rem",
                fontFamily: "'Inter', sans-serif",
              }}>
                Filed under
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      padding: "0.3rem 0.75rem",
                      borderRadius: "9999px",
                      background: "#F4F9FF",
                      border: "1px solid #E2EBF6",
                      color: "#506A84",
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
            position: "sticky",
            top: "6rem",
          }}>
            {/* About Prothom */}
            <div style={{
              background: "#F4F9FF",
              border: "1px solid #E2EBF6",
              borderRadius: "1.25rem",
              padding: "1.5rem",
            }}>
              <div style={{
                display: "flex", alignItems: "center",
                gap: "0.75rem", marginBottom: "1rem",
              }}>
                <div style={{
                  width: "36px", height: "36px",
                  borderRadius: "10px",
                  background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: "16px", color: "white",
                }}>
                  P
                </div>
                <div>
                  <div style={{
                    fontSize: "0.82rem", fontWeight: 700,
                    color: "#0D1B2A",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                    Prothom Analytica India
                  </div>
                  <div style={{
                    fontSize: "0.68rem", color: "#8BA8C8",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Research-first technology
                  </div>
                </div>
              </div>
              <p style={{
                fontSize: "0.78rem", color: "#506A84",
                lineHeight: 1.7, marginBottom: "1rem",
                fontFamily: "'Inter', sans-serif",
              }}>
                We build organized systems for India&apos;s most
                ignored problems. YPark is our first product.
              </p>
              <Link
                href="/about"
                className="btn-ghost"
                style={{ fontSize: "0.78rem" }}
              >
                Our story →
              </Link>
            </div>

            {/* YPark CTA */}
            <div style={{
              background: "linear-gradient(135deg, #1565C0, #1E88E5)",
              borderRadius: "1.25rem",
              padding: "1.5rem",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(21,101,192,0.2)",
            }}>
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
                backgroundSize: "16px 16px",
              }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "1.5rem", marginBottom: "0.625rem" }}>🅿️</div>
                <div style={{
                  fontSize: "0.875rem", fontWeight: 700,
                  color: "white", marginBottom: "0.375rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  Explore YPark
                </div>
                <div style={{
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: "1rem",
                  fontFamily: "'Inter', sans-serif",
                  lineHeight: 1.6,
                }}>
                  India&apos;s organized parking marketplace.
                  Live in 6 cities.
                </div>
                <a
                  href="https://ypark.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.625rem",
                    background: "rgba(255,255,255,0.15)",
                    color: "white",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    textDecoration: "none",
                    fontFamily: "'Inter', sans-serif",
                    transition: "background 0.2s ease",
                  }}>
                  Visit YPark →
                </a>
              </div>
            </div>

            {/* Subscribe */}
            <div style={{
              background: "#FFFFFF",
              border: "1px solid #E2EBF6",
              borderRadius: "1.25rem",
              padding: "1.5rem",
              boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
            }}>
              <div style={{
                fontSize: "0.65rem", fontWeight: 700,
                color: "#00C9A7", letterSpacing: "0.12em",
                textTransform: "uppercase", marginBottom: "0.5rem",
                fontFamily: "'Inter', sans-serif",
              }}>
                Newsletter
              </div>
              <div style={{
                fontSize: "0.875rem", fontWeight: 700,
                color: "#0D1B2A", marginBottom: "0.375rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}>
                Get insights in your inbox.
              </div>
              <div style={{
                fontSize: "0.75rem", color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
                marginBottom: "1rem", lineHeight: 1.6,
              }}>
                No marketing. Just research.
              </div>
              <Link href="/#insights" className="btn-secondary" style={{
                width: "100%", justifyContent: "center",
                fontSize: "0.8rem", padding: "0.625rem",
              }}>
                Subscribe
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .article-body-grid {
            grid-template-columns: 1fr 280px !important;
          }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────
// RELATED ARTICLES
// ─────────────────────────────────────────
function RelatedArticles({ related }) {
  if (related.length === 0) return null;

  return (
    <section style={{
      background: "#F4F9FF",
      padding: "4rem 0",
      borderBottom: "1px solid #E2EBF6",
    }}>
      <div className="section-wrap">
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
            More Insights
          </span>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}>
          {related.map((article) => {
            const colors = categoryColors[article.categorySlug] || categoryColors["product"];
            const icon = categoryIcons[article.categorySlug] || "📌";
            const hasCoverImage = Boolean(article.cover);
            return (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                style={{ textDecoration: "none", display: "block" }}
              >
                <div style={{
                  background: "#FFFFFF",
                  border: "1px solid #E2EBF6",
                  borderRadius: "1.25rem",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
                }}>
                  <div style={{
                    height: "180px",
                    position: "relative",
                    overflow: "hidden",
                    background: hasCoverImage
                      ? "#D9E6F5"
                      : `linear-gradient(135deg, ${colors.color}18 0%, rgba(21,101,192,0.08) 100%)`,
                    ...(hasCoverImage
                      ? {
                          backgroundImage: `linear-gradient(180deg, rgba(13,27,42,0.05) 0%, rgba(13,27,42,0.28) 100%), url(${article.cover})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : {}),
                  }}>
                    {!hasCoverImage && (
                      <div style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "2rem",
                      }}>
                        {icon}
                      </div>
                    )}
                    <div style={{
                      position: "absolute",
                      top: "1rem",
                      left: "1rem",
                      display: "inline-flex",
                      padding: "0.2rem 0.55rem",
                      borderRadius: "9999px",
                      background: "rgba(255,255,255,0.9)",
                      border: `1px solid ${colors.border}`,
                      backdropFilter: "blur(8px)",
                    }}>
                      <span style={{
                        fontSize: "0.6rem",
                        fontWeight: 700,
                        color: colors.color,
                        letterSpacing: "0.06em",
                        fontFamily: "'Inter', sans-serif",
                      }}>
                        {article.category.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: "1.25rem 1.25rem 1.35rem" }}>
                    <div style={{
                      fontSize: "0.875rem", fontWeight: 700,
                      color: "#0D1B2A", lineHeight: 1.4,
                      marginBottom: "0.375rem",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                    }}>
                      {article.title}
                    </div>
                    <div style={{
                      fontSize: "0.72rem", color: "#8BA8C8",
                      fontFamily: "'Inter', sans-serif",
                    }}>
                      {article.readTime} · {article.publishedAt}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div style={{
          textAlign: "center", marginTop: "2rem",
        }}>
          <Link href="/insights" className="btn-ghost">
            All Insights
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}