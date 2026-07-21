import { useEffect, useRef, useState } from "react";

const ROLES = [
  "Full Stack Developer",
  "UI/UX Enthusiast",
  "React Specialist",
  "Problem Solver",
];

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  /* ── Typewriter ── */
  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 80);
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex((c) => c - 1);
      }, 40);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex((r) => (r + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  /* ── Particle Canvas ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > W) p.dx *= -1;
        if (p.y < 0 || p.y > H) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232,25,44,${p.alpha})`;
        ctx.fill();
      });

      /* connect nearby dots */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y
          );
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(232,25,44,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg,#1a0003 0%,#2d0008 50%,#1a0005 100%)",
        overflow: "hidden",
        fontFamily: "'Inter',sans-serif",
      }}
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Glow blobs */}
      <div style={blob("#e8192c", "10%", "20%", 420)} />
      <div style={blob("#b01020", "70%", "60%", 320)} />
      <div style={blob("#ff4d00", "50%", "80%", 260)} />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 24px",
          maxWidth: 760,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(232,25,44,0.12)",
            border: "1px solid rgba(232,25,44,0.35)",
            borderRadius: 999,
            padding: "6px 18px",
            marginBottom: 28,
            fontSize: 13,
            color: "#ff8a95",
            letterSpacing: "0.06em",
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 8px #22c55e",
              display: "inline-block",
            }}
          />
          Available for opportunities
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: "clamp(2.4rem,6vw,4.2rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            margin: "0 0 16px",
            background: "linear-gradient(90deg,#ffffff 30%,#ff8a95 70%,#ffb3bb 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em",
          }}
        >
          Hi, I'm Your Name
        </h1>

        {/* Typewriter */}
        <div
          style={{
            fontSize: "clamp(1.1rem,3vw,1.6rem)",
            color: "#ffb3bb",
            fontWeight: 500,
            marginBottom: 28,
            height: "2em",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 4,
          }}
        >
          <span style={{ color: "#e8192c" }}>&gt;</span>
          <span style={{ color: "#ffffff" }}>{displayed}</span>
          <span
            style={{
              display: "inline-block",
              width: 2,
              height: "1.2em",
              background: "#e8192c",
              animation: "blink 1s step-end infinite",
            }}
          />
        </div>

        {/* Bio */}
        <p
          style={{
            fontSize: "clamp(0.95rem,2vw,1.1rem)",
            color: "#c07070",
            lineHeight: 1.75,
            maxWidth: 560,
            margin: "0 auto 44px",
          }}
        >
          I craft performant, pixel-perfect web experiences with modern
          technologies. Passionate about clean code, creative interfaces, and
          turning ideas into reality.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => scrollTo("projects")}
            style={primaryBtn}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, primaryBtnHover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, primaryBtn)}
          >
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => scrollTo("about")}
            style={ghostBtn}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, ghostBtnHover)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, ghostBtn)}
          >
            About Me
          </button>
        </div>

        {/* Social links */}
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 48 }}>
          {[
            { label: "GitHub", href: "https://github.com", icon: githubIcon() },
            { label: "LinkedIn", href: "https://linkedin.com", icon: linkedinIcon() },
            { label: "Twitter", href: "https://twitter.com", icon: twitterIcon() },
          ].map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                color: "#7a3030",
                transition: "color 0.2s,transform 0.2s",
                display: "inline-flex",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#ff8a95";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#7a3030";
                e.currentTarget.style.transform = "none";
              }}
            >
              {icon}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "#5a2020",
          fontSize: 11,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          animation: "fadeInUp 1s ease 1s both",
        }}
      >
        <span>Scroll</span>
        <div
          style={{
            width: 20,
            height: 32,
            border: "2px solid #5a2020",
            borderRadius: 999,
            display: "flex",
            justifyContent: "center",
            paddingTop: 4,
          }}
        >
          <div
            style={{
              width: 4,
              height: 8,
              background: "#e8192c",
              borderRadius: 999,
              animation: "scrollDot 1.8s ease infinite",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes scrollDot { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(12px);opacity:0} }
        @keyframes fadeInUp { from{opacity:0;transform:translate(-50%,16px)} to{opacity:1;transform:translate(-50%,0)} }
      `}</style>
    </section>
  );
}

/* helpers */
const blob = (color, top, left, size) => ({
  position: "absolute",
  top,
  left,
  width: size,
  height: size,
  borderRadius: "50%",
  background: color,
  filter: "blur(120px)",
  opacity: 0.08,
  pointerEvents: "none",
});

const primaryBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "14px 32px",
  background: "linear-gradient(135deg,#e8192c,#b01020)",
  color: "#fff",
  border: "none",
  borderRadius: 12,
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  transition: "all 0.25s",
  boxShadow: "0 0 0 0 rgba(232,25,44,0)",
};
const primaryBtnHover = {
  ...primaryBtn,
  transform: "translateY(-2px)",
  boxShadow: "0 12px 32px rgba(232,25,44,0.4)",
};
const ghostBtn = {
  padding: "14px 32px",
  background: "transparent",
  color: "#c07070",
  border: "1px solid rgba(192,112,112,0.25)",
  borderRadius: 12,
  fontSize: 15,
  fontWeight: 600,
  cursor: "pointer",
  transition: "all 0.25s",
};
const ghostBtnHover = {
  ...ghostBtn,
  borderColor: "rgba(232,25,44,0.5)",
  color: "#ff8a95",
  transform: "translateY(-2px)",
};

function githubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
function linkedinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
function twitterIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}