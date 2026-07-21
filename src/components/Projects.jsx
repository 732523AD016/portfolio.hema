
import { useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    title: "Modern Web Application",
    description: "A modern and responsive web application focused on performance, clean UI, and better user experience.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    category: "Full Stack",
    icon: "🌐",
    link: "https://www.linkedin.com/posts/activity-7471086981729370112-4Fni?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 2,
    title: "Freelance — Elite Hire",
    description: "A futuristic freelance hiring platform designed to connect businesses with elite tech talent. Premium UI with glassmorphism design and smooth animations.",
    tags: ["React", "JavaScript", "UI/UX"],
    category: "Frontend",
    icon: "💼",
    link: "https://www.linkedin.com/posts/activity-7468668653077434368-7F_P?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 3,
    title: "Production-Grade Frontend",
    description: "A distinctive, high-quality user interface with bold visual identity, premium typography, smooth animations, and pixel-perfect responsive layouts.",
    tags: ["React", "CSS", "Design Systems", "a11y"],
    category: "Frontend",
    icon: "🎨",
    link: "https://www.linkedin.com/posts/activity-7467443542056054784-E3dq?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 4,
    title: "NEXADRONE ULTRA PROMAX",
    description: "Futuristic Autonomous Drone Intelligence Platform with ARIA AI Assistant, mission planning, live telemetry, radar detection, and real-time analytics dashboard.",
    tags: ["JavaScript", "AI", "UI/UX", "WebGL"],
    category: "AI / ML",
    icon: "🚁",
    link: "https://www.linkedin.com/posts/activity-7467219418410819584-e2oP?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 5,
    title: "Hema AI — Smart Startup Builder",
    description: "An AI-powered platform to help innovators transform startup ideas into real-world products with idea validation, smart UI/UX recommendations, and intelligent code assistance.",
    tags: ["AI", "Node.js", "JavaScript"],
    category: "AI / ML",
    icon: "🤖",
    link: "https://www.linkedin.com/posts/activity-7465774186167382016-ybj5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 6,
    title: "NEXUS VAULT",
    description: "Cyberpunk-inspired Virtual File Storage Platform with animated boot screen, AI onboarding, vault plan selection, biometric security UI, and drag & drop upload simulation.",
    tags: ["HTML", "CSS", "JavaScript", "Animations"],
    category: "Creative",
    icon: "🔐",
    link: "https://www.linkedin.com/posts/activity-7465660185076985856-BhPo?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 7,
    title: "Freelance Elite Hire v2",
    description: "Premium Gold, Black & White UI freelance platform with glassmorphism design, interactive hero section, freelancer profile system, and hiring dashboard concept.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Frontend",
    icon: "✨",
    link: "https://www.linkedin.com/posts/activity-7465405719962353664-MT3f?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 8,
    title: "Hand Gesture Filter System",
    description: "Real-time hand gesture detection using webcam that automatically applies different filters and actions based on detected gestures using Computer Vision.",
    tags: ["Python", "OpenCV", "MediaPipe", "AI"],
    category: "AI / ML",
    icon: "✋",
    link: "https://www.linkedin.com/posts/activity-7464915391551795200-61aW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 9,
    title: "Neural Code AI",
    description: "Intelligent coding partner with AI-powered code generation, smart bug detection & fixing, real-time code explanations, and futuristic developer experience.",
    tags: ["AI", "JavaScript", "React"],
    category: "AI / ML",
    icon: "🧠",
    link: "https://www.linkedin.com/posts/activity-7461985847790317568-YR2u?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 10,
    title: "Hema AI — OS Platform",
    description: "Complete AI Operating System for modern teams with smart automation, predictive analytics, real-time collaboration, 1200+ integrations, and cinematic glassmorphism UI.",
    tags: ["React", "JavaScript", "SaaS", "AI"],
    category: "AI / ML",
    icon: "⚡",
    link: "https://www.linkedin.com/posts/activity-7461707272415748096-P9PU?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 11,
    title: "DevForge",
    description: "Next-gen developer ecosystem platform with cyberpunk neon UI, AI-powered features, smart dashboards, and immersive developer experience.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Creative",
    icon: "💚",
    link: "https://www.linkedin.com/posts/activity-7460946635703914497-7ddD?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 12,
    title: "Vite Project Setup",
    description: "Exploring modern web development with Vite — fast development server, clean folder structure, and optimized build workflow.",
    tags: ["Vite", "React", "JavaScript"],
    category: "Tool",
    icon: "🔥",
    link: "https://www.linkedin.com/posts/activity-7460941544569823232-6dCr?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 13,
    title: "AetherPulse OS",
    description: "Futuristic OS-inspired project with interactive dashboard, responsive design, smooth animations, and dynamic modules using modern web technologies.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Creative",
    icon: "🌌",
    link: "https://www.linkedin.com/posts/activity-7460578981159866368-qTnN?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 14,
    title: "E-Commerce Dashboard",
    description: "Fully functional E-commerce Website Dashboard with sales analytics, order management, customer tracking, product management, and interactive charts.",
    tags: ["HTML", "CSS", "JavaScript", "Node.js"],
    category: "Full Stack",
    icon: "🛒",
    link: "https://www.linkedin.com/posts/activity-7460336507585994752-IGGi?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 15,
    title: "Notes App",
    description: "Minimal, responsive Notes App with add/edit/delete notes, localStorage integration, light/dark mode toggle, and clean professional UI.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Web App",
    icon: "📝",
    link: "https://www.linkedin.com/posts/activity-7455811400272121856-Vvf7?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 16,
    title: "SkillKart — Portfolio Builder",
    description: "Online Portfolio Builder using localStorage — upload profile picture & resume, add education/skills/projects, dark/light theme, public link + QR code sharing.",
    tags: ["HTML", "CSS", "JavaScript"],
    category: "Web App",
    icon: "🚀",
    link: "https://www.linkedin.com/posts/activity-7357309331991654400-ftEK?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 17,
    title: "Eco-Friendly Route Planner",
    description: "Smart route planner suggesting low traffic, less fuel consumption, and greener paths using Google Maps API and Carbon Emission API.",
    tags: ["HTML", "CSS", "JavaScript", "Google Maps API"],
    category: "Web App",
    icon: "🌱",
    link: "https://www.linkedin.com/posts/activity-7357290460257701889-TYv3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      style={{
        background: "#0a0000",
        minHeight: "100vh",
        padding: "100px 0 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* bg dots */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              borderRadius: "50%",
              background: `rgba(220,38,38,${0.15 + (i % 4) * 0.08})`,
              top: `${(i * 17 + 5) % 100}%`,
              left: `${(i * 23 + 10) % 100}%`,
              animation: `twinkle ${2 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.3) % 2}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes twinkle {
          0%,100% { opacity:0.2; transform:scale(1); }
          50% { opacity:1; transform:scale(1.8); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(24px); }
          to { opacity:1; transform:translateY(0); }
        }
        .pcard {
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        .pcard:hover {
          transform: translateY(-10px);
          border-color: rgba(220,38,38,0.6) !important;
          box-shadow: 0 24px 60px rgba(220,38,38,0.2);
        }
        .pcard:hover .card-glow {
          opacity: 1 !important;
        }
        .pcard:hover .view-btn {
          background: #dc2626 !important;
          color: #fff !important;
          border-color: #dc2626 !important;
        }
        .catbtn { transition: all 0.2s ease; cursor: pointer; }
        .catbtn:hover { color: #fca5a5 !important; border-color: rgba(220,38,38,0.5) !important; }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "56px", opacity: visible ? 1 : 0, transition: "opacity 0.6s" }}>
          <p style={{ color: "#f87171", fontSize: "13px", fontWeight: 600, letterSpacing: "3px", textTransform: "uppercase", fontFamily: "monospace", marginBottom: "12px" }}>
            &gt; My Work
          </p>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, color: "#fff", margin: "0 0 14px", lineHeight: 1.1 }}>
            Featured{" "}
            <span style={{ color: "#f87171" }}>Projects</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "15px", maxWidth: "460px", margin: "0 auto", lineHeight: 1.7 }}>
            Real projects. Real work. Click any card to view on LinkedIn.
          </p>
          <div style={{ width: "56px", height: "3px", background: "linear-gradient(90deg,#dc2626,#f87171)", borderRadius: "2px", margin: "20px auto 0" }} />
        </div>

        {/* Category Filter */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", marginBottom: "44px" }}>
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                className="catbtn"
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "7px 18px",
                  borderRadius: "999px",
                  border: `1px solid ${active ? "rgba(220,38,38,0.7)" : "rgba(255,255,255,0.1)"}`,
                  background: active ? "rgba(220,38,38,0.2)" : "rgba(255,255,255,0.03)",
                  color: active ? "#f87171" : "rgba(255,255,255,0.45)",
                  fontSize: "13px",
                  fontWeight: active ? 600 : 400,
                  outline: "none",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Count */}
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.2)", fontSize: "12px", fontFamily: "monospace", marginBottom: "28px" }}>
          {filtered.length} project{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" }}>
          {filtered.map((p, i) => (
            <div
              key={p.id}
              className="pcard"
              onClick={() => window.open(p.link, "_blank", "noopener,noreferrer")}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "26px",
                position: "relative",
                overflow: "hidden",
                animation: `fadeUp 0.5s ease forwards`,
                animationDelay: `${i * 0.04}s`,
                opacity: 0,
              }}
            >
              {/* top glow line */}
              <div
                className="card-glow"
                style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "1px",
                  background: "linear-gradient(90deg,transparent,#dc2626,transparent)",
                  opacity: 0, transition: "opacity 0.3s",
                }}
              />

              {/* number */}
              <span style={{ position: "absolute", top: "18px", right: "20px", fontFamily: "monospace", fontSize: "11px", color: "rgba(255,255,255,0.12)", letterSpacing: "1px" }}>
                {String(p.id).padStart(2, "0")}
              </span>

              {/* icon */}
              <div style={{ fontSize: "30px", marginBottom: "14px" }}>{p.icon}</div>

              {/* category badge */}
              <span style={{
                display: "inline-block", fontSize: "11px", fontWeight: 600,
                letterSpacing: "1px", textTransform: "uppercase",
                padding: "3px 10px", borderRadius: "999px", marginBottom: "10px",
                background: "rgba(220,38,38,0.12)", color: "#f87171",
                border: "1px solid rgba(220,38,38,0.25)",
              }}>
                {p.category}
              </span>

              {/* title */}
              <h3 style={{ color: "#fff", fontSize: "17px", fontWeight: 700, margin: "0 0 10px", lineHeight: 1.3 }}>
                {p.title}
              </h3>

              {/* description */}
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px", lineHeight: 1.65, margin: "0 0 18px" }}>
                {p.description}
              </p>

              {/* tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "20px" }}>
                {p.tags.map((tag) => (
                  <span key={tag} style={{
                    fontSize: "11px", padding: "3px 9px", borderRadius: "6px",
                    background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* footer */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.18)", fontFamily: "monospace" }}>linkedin.com</span>
                <button
                  className="view-btn"
                  style={{
                    display: "flex", alignItems: "center", gap: "6px",
                    padding: "7px 14px", borderRadius: "8px",
                    background: "rgba(220,38,38,0.12)",
                    border: "1px solid rgba(220,38,38,0.35)",
                    color: "#f87171", fontSize: "12px", fontWeight: 600,
                    cursor: "pointer", outline: "none",
                    transition: "all 0.25s ease",
                  }}
                >
                  View Project
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: "64px" }}>
          <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "14px", marginBottom: "18px" }}>
            Want to collaborate on something great?
          </p>
          <a
            href="#contact"
            style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "13px 34px",
              background: "linear-gradient(135deg,#dc2626,#991b1b)",
              color: "#fff", borderRadius: "8px",
              fontWeight: 700, fontSize: "14px", textDecoration: "none",
              boxShadow: "0 8px 28px rgba(220,38,38,0.3)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 36px rgba(220,38,38,0.45)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(220,38,38,0.3)"; }}
          >
            Let's Work Together
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
