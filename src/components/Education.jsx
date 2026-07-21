import React, { useEffect, useRef, useState } from "react";

/**
 * Education Section — Single File Version (CSS embedded inside JSX)
 * Just import and use: <Education />
 * Edit `educationData` below with your real details.
 */

const educationData = [
  {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    college: "Autonomous Institute of Higher Education",
    year: "2022 - 2026",
    score: "CGPA: 8.7 / 10",
    icon: "🎓",
  },
  {
    degree: "Higher Secondary (XII)",
    college: "Govt. Higher Secondary School",
    year: "2020 - 2022",
    score: "Percentage: 89%",
    icon: "📘",
  },
  {
    degree: "Secondary School (X)",
    college: "Govt. High School",
    year: "2019 - 2020",
    score: "Percentage: 80%",
    icon: "✏️",
  },
];

function useRevealOnScroll() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

function TimelineItem({ item, index }) {
  const [ref, visible] = useRevealOnScroll();
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`edu-item ${isLeft ? "edu-item-left" : "edu-item-right"} ${
        visible ? "edu-visible" : ""
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="edu-dot">
        <span>{item.icon}</span>
      </div>

      <div className="edu-card">
        <span className="edu-year">{item.year}</span>
        <h3 className="edu-degree">{item.degree}</h3>
        <p className="edu-college">{item.college}</p>
        {item.score && <p className="edu-score">{item.score}</p>}
      </div>
    </div>
  );
}

export default function Education() {
  const [headerRef, headerVisible] = useRevealOnScroll();

  return (
    <section id="education" className="education-section">
      <style>{`
        .education-section {
          position: relative;
          padding: 100px 24px;
          background: linear-gradient(180deg, #0a0303 0%, #1a0506 50%, #0a0303 100%);
          overflow: hidden;
        }
        .edu-bg-glow {
          position: absolute;
          top: 10%;
          left: 50%;
          transform: translateX(-50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .edu-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 70px;
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .edu-header.edu-visible { opacity: 1; transform: translateY(0); }
        .edu-eyebrow {
          display: inline-block;
          color: #ef4444;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .edu-title {
          font-size: 48px;
          font-weight: 800;
          color: #fdf2f2;
          margin: 0;
          letter-spacing: -0.5px;
        }
        .edu-divider {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #dc2626, #7f1d1d);
          margin: 20px auto 0;
          border-radius: 2px;
        }
        .edu-timeline { position: relative; max-width: 900px; margin: 0 auto; }
        .edu-line {
          position: absolute;
          top: 0; bottom: 0; left: 50%;
          width: 2px;
          transform: translateX(-50%);
          background: linear-gradient(180deg, transparent, rgba(220, 38, 38, 0.5), transparent);
        }
        .edu-item {
          position: relative;
          display: flex;
          align-items: center;
          width: 100%;
          margin-bottom: 56px;
          opacity: 0;
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .edu-item-left { justify-content: flex-start; transform: translateX(-40px); }
        .edu-item-right { justify-content: flex-end; transform: translateX(40px); }
        .edu-item.edu-visible { opacity: 1; transform: translateX(0); }
        .edu-dot {
          position: absolute;
          left: 50%; top: 50%;
          transform: translate(-50%, -50%);
          width: 48px; height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #dc2626, #450a0a);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px;
          box-shadow: 0 0 0 6px rgba(220, 38, 38, 0.12), 0 0 24px rgba(220, 38, 38, 0.4);
          z-index: 2;
        }
        .edu-card {
          width: 44%;
          background: rgba(40, 10, 12, 0.45);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(220, 38, 38, 0.2);
          border-radius: 16px;
          padding: 22px 26px;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .edu-card:hover {
          transform: translateY(-6px);
          border-color: rgba(220, 38, 38, 0.55);
          box-shadow: 0 12px 32px rgba(220, 38, 38, 0.18);
        }
        .edu-year {
          display: inline-block;
          font-size: 12px;
          font-weight: 700;
          color: #f87171;
          background: rgba(220, 38, 38, 0.12);
          border: 1px solid rgba(220, 38, 38, 0.3);
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 12px;
          letter-spacing: 0.5px;
        }
        .edu-degree { font-size: 19px; font-weight: 700; color: #fdf2f2; margin: 0 0 6px; }
        .edu-college { font-size: 14px; color: rgba(253, 242, 242, 0.65); margin: 0 0 8px; }
        .edu-score { font-size: 13px; font-weight: 600; color: #ef4444; margin: 0; }

        @media (max-width: 768px) {
          .edu-title { font-size: 34px; }
          .edu-line { left: 24px; }
          .edu-item, .edu-item-left, .edu-item-right {
            justify-content: flex-start !important;
            padding-left: 56px;
            transform: translateX(0) translateY(24px) !important;
          }
          .edu-item.edu-visible { transform: translateX(0) translateY(0) !important; }
          .edu-dot { left: 24px; width: 40px; height: 40px; font-size: 16px; }
          .edu-card { width: 100%; }
        }
      `}</style>

      <div className="edu-bg-glow" />

      <div ref={headerRef} className={`edu-header ${headerVisible ? "edu-visible" : ""}`}>
        <span className="edu-eyebrow">My Journey</span>
        <h2 className="edu-title">Education</h2>
        <div className="edu-divider" />
      </div>

      <div className="edu-timeline">
        <div className="edu-line" />
        {educationData.map((item, index) => (
          <TimelineItem key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}