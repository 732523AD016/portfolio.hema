import React from "react";

/**
 * Resume Section — Single File Version (CSS embedded inside JSX)
 * Usage: <Resume resumeUrl="/resume.pdf" />
 * Put your actual resume PDF inside the public folder.
 */

export default function Resume({ resumeUrl = "/resume.pdf" }) {
  return (
    <section id="resume" className="resume-section">
      <style>{`
        .resume-section {
          position: relative;
          padding: 100px 24px;
          background: linear-gradient(180deg, #0a0303 0%, #1a0506 50%, #0a0303 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .resume-header { text-align: center; max-width: 700px; margin-bottom: 60px; }
        .resume-eyebrow {
          display: inline-block;
          color: #ef4444;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .resume-title {
          font-size: 48px;
          font-weight: 800;
          color: #fdf2f2;
          margin: 0;
          letter-spacing: -0.5px;
        }
        .resume-divider {
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, #dc2626, #7f1d1d);
          margin: 20px auto 0;
          border-radius: 2px;
        }
        .resume-card-wrap {
          position: relative;
          border-radius: 22px;
          padding: 2px;
          max-width: 480px;
          width: 100%;
          background: linear-gradient(120deg, #dc2626, #450a0a, #dc2626, #7f1d1d, #dc2626);
          background-size: 300% 300%;
          animation: resume-glow-rotate 6s ease infinite;
        }
        @keyframes resume-glow-rotate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .resume-card {
          position: relative;
          background: rgba(20, 5, 6, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 20px;
          padding: 44px 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          transition: transform 0.35s ease;
        }
        .resume-card-wrap:hover .resume-card { transform: translateY(-6px); }
        .resume-preview {
          width: 100%;
          border: 1px dashed rgba(220, 38, 38, 0.35);
          border-radius: 14px;
          padding: 36px 20px;
          margin-bottom: 28px;
          background: rgba(220, 38, 38, 0.05);
        }
        .resume-preview-icon { font-size: 44px; margin-bottom: 12px; }
        .resume-preview-text { font-size: 16px; font-weight: 700; color: #fdf2f2; margin: 0 0 4px; }
        .resume-preview-sub { font-size: 13px; color: rgba(253, 242, 242, 0.55); margin: 0; }
        .resume-actions {
          display: flex;
          gap: 14px;
          width: 100%;
          flex-wrap: wrap;
          justify-content: center;
        }
        .resume-btn {
          flex: 1 1 180px;
          text-align: center;
          padding: 13px 20px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          letter-spacing: 0.3px;
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
          cursor: pointer;
        }
        .resume-btn-primary {
          background: linear-gradient(135deg, #dc2626, #7f1d1d);
          color: #fff;
          box-shadow: 0 8px 20px rgba(220, 38, 38, 0.3);
        }
        .resume-btn-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(220, 38, 38, 0.45);
        }
        .resume-btn-outline {
          background: transparent;
          color: #fdf2f2;
          border: 1px solid rgba(253, 242, 242, 0.3);
        }
        .resume-btn-outline:hover {
          transform: translateY(-3px);
          background: rgba(253, 242, 242, 0.08);
          border-color: rgba(253, 242, 242, 0.6);
        }
        @media (max-width: 480px) {
          .resume-title { font-size: 34px; }
          .resume-card { padding: 32px 20px; }
          .resume-btn { flex: 1 1 100%; }
        }
      `}</style>

      <div className="resume-header">
        <span className="resume-eyebrow">Get To Know More</span>
        <h2 className="resume-title">Resume</h2>
        <div className="resume-divider" />
      </div>

      <div className="resume-card-wrap">
        <div className="resume-card">
          <div className="resume-preview">
            <div className="resume-preview-icon">📄</div>
            <p className="resume-preview-text">Hema_Periyasamy_Resume.pdf</p>
            <p className="resume-preview-sub">Updated June 2026</p>
          </div>

          <div className="resume-actions">
            <a href={resumeUrl} download className="resume-btn resume-btn-primary">
              ⬇ Download Resume
            </a>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn resume-btn-outline"
            >
              👁 View Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}