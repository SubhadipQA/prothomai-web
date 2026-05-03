"use client";

import { useState } from "react";

const inquiryTypes = [
  {
    value: "Product Inquiry",
    label: "Product Inquiry",
    icon: "🅿️",
    desc: "Questions about YPark",
    color: "#1565C0",
    bg: "#EBF4FF",
    border: "#BDD2FF",
  },
  {
    value: "Partnership",
    label: "Partnership",
    icon: "🤝",
    desc: "Collaboration opportunities",
    color: "#00A886",
    bg: "rgba(0,201,167,0.08)",
    border: "rgba(0,201,167,0.2)",
  },
  {
    value: "Investor",
    label: "Investor",
    icon: "📈",
    desc: "Investment & funding",
    color: "#7B1FA2",
    bg: "rgba(123,31,162,0.08)",
    border: "rgba(123,31,162,0.2)",
  },
  {
    value: "Press",
    label: "Press & Media",
    icon: "📰",
    desc: "Press & media enquiries",
    color: "#F57F17",
    bg: "rgba(245,127,23,0.08)",
    border: "rgba(245,127,23,0.2)",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleInquiryType = (value) => {
    setForm({ ...form, inquiryType: value });
    setError("");
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message || !form.inquiryType) {
      setError("Please fill in all required fields and select an inquiry type.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("idle");
        return;
      }

      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        inquiryType: "",
        message: "",
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <section
      id="contact"
      style={{
        background: "#F4F9FF",
        borderTop: "1px solid #E2EBF6",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid pattern */}
      <div
        className="grid-pattern"
        style={{
          position: "absolute", inset: 0,
          pointerEvents: "none", opacity: 0.4,
        }}
      />

      {/* Glow */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%,-50%)",
        width: "600px", height: "400px",
        borderRadius: "9999px",
        background: "radial-gradient(ellipse, rgba(21,101,192,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div className="section-wrap section-pad">

        {/* ── Header ── */}
        <div style={{
          textAlign: "center",
          marginBottom: "4rem",
        }}>
          <span className="section-label">Contact</span>
          <h2 className="section-heading">
            Let&apos;s talk.{" "}
            <span style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #1565C0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              We respond within 24 hours.
            </span>
          </h2>
          <p className="section-sub" style={{
            margin: "1rem auto 0",
            textAlign: "center",
          }}>
            Whether you are a parking owner, an investor, a government
            body or a journalist — we want to hear from you.
          </p>
        </div>

        {/* ── Main Grid ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "2rem",
            alignItems: "start",
          }}
          className="contact-grid"
        >

          {/* ── LEFT — Form ── */}
          <div style={{
            background: "#FFFFFF",
            border: "1px solid #E2EBF6",
            borderRadius: "1.5rem",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(13,27,42,0.06)",
          }}>
            {/* Gradient top */}
            <div style={{
              height: "4px",
              background: "linear-gradient(90deg, #00C9A7, #1565C0)",
            }} />

            <div style={{ padding: "2rem" }}>

              {/* Inquiry type selector */}
              <div style={{ marginBottom: "1.75rem" }}>
                <label style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#506A84",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "0.875rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  What is this about? *
                </label>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.625rem",
                }}>
                  {inquiryTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => handleInquiryType(type.value)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.625rem",
                        padding: "0.875rem 1rem",
                        borderRadius: "0.875rem",
                        border: form.inquiryType === type.value
                          ? `1.5px solid ${type.color}`
                          : "1.5px solid #E2EBF6",
                        background: form.inquiryType === type.value
                          ? type.bg
                          : "#FFFFFF",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        textAlign: "left",
                      }}
                      onMouseEnter={(e) => {
                        if (form.inquiryType !== type.value) {
                          e.currentTarget.style.borderColor = type.border;
                          e.currentTarget.style.background = type.bg;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (form.inquiryType !== type.value) {
                          e.currentTarget.style.borderColor = "#E2EBF6";
                          e.currentTarget.style.background = "#FFFFFF";
                        }
                      }}
                    >
                      <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>
                        {type.icon}
                      </span>
                      <div>
                        <div style={{
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          color: form.inquiryType === type.value
                            ? type.color
                            : "#0D1B2A",
                          fontFamily: "'Inter', sans-serif",
                          lineHeight: 1.2,
                        }}>
                          {type.label}
                        </div>
                        <div style={{
                          fontSize: "0.68rem",
                          color: "#8BA8C8",
                          fontFamily: "'Inter', sans-serif",
                          marginTop: "0.1rem",
                        }}>
                          {type.desc}
                        </div>
                      </div>
                      {form.inquiryType === type.value && (
                        <div style={{
                          marginLeft: "auto",
                          width: "16px", height: "16px",
                          borderRadius: "9999px",
                          background: type.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}>
                          <svg width="8" height="8" viewBox="0 0 24 24" fill="none"
                            stroke="white" strokeWidth="3"
                            strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name + Email row */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.875rem",
                marginBottom: "0.875rem",
              }}
                className="form-row"
              >
                <div>
                  <label style={{
                    display: "block",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#506A84",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    style={{
                      width: "100%",
                      padding: "0.75rem 1rem",
                      borderRadius: "0.75rem",
                      border: "1.5px solid #E2EBF6",
                      background: "#F4F9FF",
                      fontSize: "0.875rem",
                      color: "#0D1B2A",
                      fontFamily: "'Inter', sans-serif",
                      outline: "none",
                      transition: "border-color 0.2s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#1565C0"}
                    onBlur={(e) => e.target.style.borderColor = "#E2EBF6"}
                  />
                </div>
                <div>
                  <label style={{
                    display: "block",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    color: "#506A84",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    style={{
                      width: "100%",
                      padding: "0.75rem 1rem",
                      borderRadius: "0.75rem",
                      border: "1.5px solid #E2EBF6",
                      background: "#F4F9FF",
                      fontSize: "0.875rem",
                      color: "#0D1B2A",
                      fontFamily: "'Inter', sans-serif",
                      outline: "none",
                      transition: "border-color 0.2s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "#1565C0"}
                    onBlur={(e) => e.target.style.borderColor = "#E2EBF6"}
                  />
                </div>
              </div>

              {/* Phone */}
              <div style={{ marginBottom: "0.875rem" }}>
                <label style={{
                  display: "block",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#506A84",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Phone
                  <span style={{
                    fontWeight: 400,
                    color: "#8BA8C8",
                    marginLeft: "0.375rem",
                    textTransform: "none",
                    letterSpacing: 0,
                    fontSize: "0.68rem",
                  }}>
                    optional
                  </span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  style={{
                    width: "100%",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.75rem",
                    border: "1.5px solid #E2EBF6",
                    background: "#F4F9FF",
                    fontSize: "0.875rem",
                    color: "#0D1B2A",
                    fontFamily: "'Inter', sans-serif",
                    outline: "none",
                    transition: "border-color 0.2s ease",
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#1565C0"}
                  onBlur={(e) => e.target.style.borderColor = "#E2EBF6"}
                />
              </div>

              {/* Message */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{
                  display: "block",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#506A84",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  marginBottom: "0.5rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what you have in mind..."
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem",
                    borderRadius: "0.75rem",
                    border: "1.5px solid #E2EBF6",
                    background: "#F4F9FF",
                    fontSize: "0.875rem",
                    color: "#0D1B2A",
                    fontFamily: "'Inter', sans-serif",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.2s ease",
                    lineHeight: 1.7,
                    minHeight: "120px",
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#1565C0"}
                  onBlur={(e) => e.target.style.borderColor = "#E2EBF6"}
                />
              </div>

              {/* Error */}
              {error && (
                <div style={{
                  padding: "0.75rem 1rem",
                  borderRadius: "0.75rem",
                  background: "rgba(192,57,43,0.06)",
                  border: "1px solid rgba(192,57,43,0.2)",
                  marginBottom: "1rem",
                  fontSize: "0.82rem",
                  color: "#C0392B",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  {error}
                </div>
              )}

              {/* Submit */}
              {status === "success" ? (
                <div style={{
                  padding: "1.25rem",
                  borderRadius: "0.875rem",
                  background: "rgba(0,201,167,0.08)",
                  border: "1px solid rgba(0,201,167,0.25)",
                  textAlign: "center",
                }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>✅</div>
                  <div style={{
                    fontSize: "0.9rem", fontWeight: 700,
                    color: "#00A886", marginBottom: "0.25rem",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                    Message sent successfully.
                  </div>
                  <div style={{
                    fontSize: "0.78rem", color: "#506A84",
                    fontFamily: "'Inter', sans-serif",
                  }}>
                    We will respond within 24 hours. Check your inbox
                    for a confirmation email.
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={status === "loading"}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    fontSize: "0.9rem",
                    padding: "0.875rem",
                    opacity: status === "loading" ? 0.7 : 1,
                    cursor: status === "loading" ? "not-allowed" : "pointer",
                  }}
                >
                  {status === "loading" ? (
                    <>
                      <div style={{
                        width: "14px", height: "14px",
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTop: "2px solid white",
                        borderRadius: "9999px",
                        animation: "spin 0.8s linear infinite",
                      }} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* ── RIGHT — Info panel ── */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}>

            {/* Direct contact */}
            <div style={{
              background: "#0D1B2A",
              borderRadius: "1.25rem",
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}>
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
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "#506A84", letterSpacing: "0.12em",
                  textTransform: "uppercase", marginBottom: "1.25rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Direct Contact
                </div>

                <div style={{
                  display: "flex", flexDirection: "column", gap: "1rem",
                }}>
                  {[
                    {
                      label: "Email",
                      value: "info@prothomai.com",
                      href: "mailto:info@prothomai.com",
                      icon: "✉️",
                    },
                    {
                      label: "Website",
                      value: "prothomai.com",
                      href: "https://prothomai.com",
                      icon: "🌐",
                    },
                    {
                      label: "Product",
                      value: "ypark.in",
                      href: "https://ypark.in",
                      icon: "🅿️",
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.875rem",
                        textDecoration: "none",
                        transition: "transform 0.2s ease",
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = "translateX(4px)"}
                      onMouseLeave={(e) => e.currentTarget.style.transform = "translateX(0)"}
                    >
                      <div style={{
                        width: "36px", height: "36px",
                        borderRadius: "10px",
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        display: "flex", alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1rem", flexShrink: 0,
                      }}>
                        {item.icon}
                      </div>
                      <div>
                        <div style={{
                          fontSize: "0.68rem", color: "#506A84",
                          fontFamily: "'Inter', sans-serif",
                          marginBottom: "0.1rem",
                        }}>
                          {item.label}
                        </div>
                        <div style={{
                          fontSize: "0.85rem", fontWeight: 600,
                          color: "#E8F4FD",
                          fontFamily: "'Inter', sans-serif",
                        }}>
                          {item.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Response time */}
            <div style={{
              background: "#FFFFFF",
              border: "1px solid #E2EBF6",
              borderRadius: "1.25rem",
              padding: "1.5rem",
              boxShadow: "0 2px 12px rgba(13,27,42,0.04)",
            }}>
              <div style={{
                display: "flex", alignItems: "flex-start",
                gap: "0.875rem",
              }}>
                <div style={{
                  width: "40px", height: "40px",
                  borderRadius: "12px",
                  background: "rgba(0,201,167,0.08)",
                  border: "1px solid rgba(0,201,167,0.2)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: "1.1rem",
                  flexShrink: 0,
                }}>
                  ⚡
                </div>
                <div>
                  <div style={{
                    fontSize: "0.875rem", fontWeight: 700,
                    color: "#0D1B2A", marginBottom: "0.25rem",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                    We respond within 24 hours
                  </div>
                  <div style={{
                    fontSize: "0.78rem", color: "#506A84",
                    fontFamily: "'Inter', sans-serif",
                    lineHeight: 1.6,
                  }}>
                    Every message is read by a founder.
                    No bots. No automated replies beyond
                    the confirmation email.
                  </div>
                </div>
              </div>
            </div>

            {/* For parking owners CTA */}
            <div style={{
              background: "linear-gradient(135deg, #1565C0, #1E88E5)",
              borderRadius: "1.25rem",
              padding: "1.5rem",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 4px 20px rgba(21,101,192,0.25)",
            }}>
              <div style={{
                position: "absolute", inset: 0, pointerEvents: "none",
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{
                  fontSize: "0.65rem", fontWeight: 700,
                  color: "rgba(255,255,255,0.7)",
                  letterSpacing: "0.1em", textTransform: "uppercase",
                  marginBottom: "0.5rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Parking Owner?
                </div>
                <div style={{
                  fontSize: "0.95rem", fontWeight: 700,
                  color: "white", marginBottom: "0.375rem",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  lineHeight: 1.3,
                }}>
                  List your parking area on YPark
                </div>
                <div style={{
                  fontSize: "0.78rem",
                  color: "rgba(255,255,255,0.8)",
                  marginBottom: "1rem",
                  fontFamily: "'Inter', sans-serif",
                }}>
                  Download the app and get started today.
                </div>
                <a
                  href="https://ypark.in/partners"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                    color: "white",
                    background: "rgba(255,255,255,0.15)",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.625rem",
                    textDecoration: "none",
                    transition: "background 0.2s ease",
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.15)"}
                >
                  Visit YPark →
                </a>
              </div>
            </div>

            {/* Company info */}
            <div style={{
              background: "#F4F9FF",
              border: "1px solid #E2EBF6",
              borderRadius: "1.25rem",
              padding: "1.25rem 1.5rem",
            }}>
              <div style={{
                display: "flex", alignItems: "center",
                gap: "0.75rem", marginBottom: "0.75rem",
              }}>
                <div style={{
                  width: "32px", height: "32px",
                  borderRadius: "9px",
                  background: "linear-gradient(135deg, #00C9A7, #1565C0)",
                  display: "flex", alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 800, fontSize: "14px", color: "white",
                  flexShrink: 0,
                }}>
                  P
                </div>
                <div style={{
                  fontSize: "0.82rem", fontWeight: 700,
                  color: "#0D1B2A",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  Prothom Analytica India Pvt. Ltd.
                </div>
              </div>
              <div style={{
                fontSize: "0.75rem", color: "#8BA8C8",
                fontFamily: "'Inter', sans-serif",
                lineHeight: 1.6,
              }}>
                Incorporated June 14, 2024 · India
                <br />
                Building organized systems for India.
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr 420px !important;
          }
        }
        @media (max-width: 640px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}