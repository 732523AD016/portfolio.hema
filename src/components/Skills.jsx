import { useEffect, useRef, useState } from "react";

const CATEGORIES = ["All", "Frontend", "Backend", "DevOps", "Tools"];


const SKILLS = [
  /* Frontend */
    { name: "HTML & CSS", level:80,cat:"Frontend",color:"#ff8a95"},
  { name: "React / Next.js", level: 55, cat: "Frontend", color: "#ff6b7a" },
  
  
  { name: "JavaScript (ES2024)", level: 45, cat: "Frontend", color: "#ffb3bb" },
 

  

  /* Backend */



{ name: "Mongodb", level: 45, cat: "Backend", color: "#ff4d5e" },
  { name: "Java", level: 30, cat: "Backend", color: "#ff4d5e" },
  
  /* DevOps */
  
  
  { name: "GitHub  / ", level: 52, cat: "DevOps", color: "#e8192c" },
  

  /* Tools */
  
  { name: "Figma", level: 65, cat: "Tools", color: "#ffb3bb" },
  { name: "VS Code", level: 80, cat: "Tools", color: "#ff8a95" },
  
];



const TECH_ICONS = [
  { name: "React", emoji: "⚛️" },
  { name: "Node", emoji: "🟢" },
  { name: "MongoDB", emoji: "🍃" },
  { name: "Java", emoji: "☕" },
  { name: "Express", emoji: "🟢" },
  { name: "Figma", emoji: "🎨" },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          setTimeout(() => setAnimated(true), 200);
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const filtered =
    activeTab === "All" ? SKILLS : SKILLS.filter((s) => s.cat === activeTab);

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg,#2d0008 0%,#1a0003 100%)",
        padding: "100px 24px",
        fontFamily: "'Inter',sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={blob("#e8192c", "10%", "70%", 350)} />
      <div style={blob("#ff4d00", "70%", "10%", 300)} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <SectionHeading tag="WHAT I KNOW" title="Skills & Technologies" />

        {/* Tech icon marquee */}
        <div
          style={{
            overflow: "hidden",
            marginBottom: 64,
            maskImage: "linear-gradient(90deg,transparent,black 10%,black 90%,transparent)",
          }}
        ></div>
          <div style={{ display: "flex", gap: 16, animation: "marquee 25s linear infinite", width: "max-content" }}>
            {[...TECH_ICONS, ...TECH_ICONS].map((t, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  background: "rgba(232,25,44,0.06)",
                  border: "1px solid rgba(232,25,44,0.15)",
                  borderRadius: 12,
                  color: "#c07070",
                  fontSize: 13,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <span style={{ fontSize: 18 }}>{t.emoji}</span>
                {t.name}
              </div>
            ))}
          </div>
        </div>

        {/* Category tabs */}
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: 48,
            opacity: visible ? 1 : 0,
            transition: "opacity 0.6s ease 0.2s",
          }}
        >
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActiveTab(c)}
              style={{
                padding: "9px 22px",
                borderRadius: 999,
                border: "1px solid",
                borderColor: activeTab === c ? "#e8192c" : "rgba(232,25,44,0.15)",
                background: activeTab === c ? "rgba(232,25,44,0.15)" : "transparent",
                color: activeTab === c ? "#ff8a95" : "#7a3030",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
                letterSpacing: "0.03em",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: 20,
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(24px)",
            transition: "all 0.6s ease 0.3s",
          }}
        >
          {filtered.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} animate={animated} delay={i * 50} />
          ))}
        </div>



      <style>{`
        @keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
      `}</style>
    </section>
  );
}

function SkillBar({ skill, animate, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setWidth(skill.level), delay);
    return () => clearTimeout(t);
  }, [animate, delay, skill.level]);

  return (
    <div
      style={{
        background: "rgba(232,25,44,0.04)",
        border: "1px solid rgba(232,25,44,0.1)",
        borderRadius: 14,
        padding: "18px 20px",
        transition: "border-color 0.25s,transform 0.25s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${skill.color}66`;
        e.currentTarget.style.transform = "translateY(-2px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(232,25,44,0.1)";
        e.currentTarget.style.transform = "none";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ color: "#ffffff", fontWeight: 600, fontSize: 14 }}>
          {skill.name}
        </span>
        <span style={{ color: skill.color, fontSize: 13, fontWeight: 700 }}>
          {skill.level}%
        </span>
      </div>

      {/* Track */}
      <div
        style={{
          height: 6,
          background: "rgba(232,25,44,0.1)",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        {/* Fill */}
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: `linear-gradient(90deg,${skill.color}88,${skill.color})`,
            borderRadius: 999,
            transition: "width 1s cubic-bezier(0.4,0,0.2,1)",
            boxShadow: `0 0 10px ${skill.color}66`,
          }}
        />
      </div>

      {/* Category tag */}
      <div style={{ marginTop: 10 }}>
        <span
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "#5a1a1a",
            textTransform: "uppercase",
          }}
        >
          {skill.cat}
        </span>
      </div>
    </div>
  );
}

function SectionHeading({ tag, title }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 60 }}>
      <span
        style={{
          display: "inline-block",
          color: "#e8192c",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: 12,
        }}
      >
        {tag}
      </span>
      <h2
        style={{
          fontSize: "clamp(1.8rem,4vw,2.8rem)",
          fontWeight: 800,
          color: "#ffffff",
          margin: 0,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>
      <div
        style={{
          width: 48,
          height: 3,
          background: "linear-gradient(90deg,#e8192c,#b01020)",
          borderRadius: 999,
          margin: "16px auto 0",
        }}
      />
    </div>
  );
}

const blob = (color, top, left, size) => ({
  position: "absolute",
  top,
  left,
  width: size,
  height: size,
  borderRadius: "50%",
  background: color,
  filter: "blur(120px)",
  opacity: 0.07,
  pointerEvents: "none",
});