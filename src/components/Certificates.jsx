import React from 'react';

const certificatesData = [
  {
    id: 1,
    title: "Full-Stack Development & AI Integration",
    issuer: "LinkedIn Learning / Achievement",
    date: "2026",
    link: "https://www.linkedin.com/posts/activity-7460570424779862016-Z3t3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 2,
    title: "Advanced Data Structures & Algorithms",
    issuer: "Technical Certification",
    date: "2025",
    link: "https://www.linkedin.com/posts/activity-7377923061846777856--Aue?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  },
  {
    id: 3,
    title: "Hackathon Excellence & Innovation",
    issuer: "Innovation Cell",
    date: "2025",
    link: "https://www.linkedin.com/posts/activity-7377922099971092481-XHMW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFOmZL0BFQpQYLOmpYLIpCfeJKUGFOoiu_c",
  }
];

export default function Certificates() {
  return (
    <section className="py-20 bg-[#1e050a] text-white font-sans">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#ff2a2a] text-xs font-bold tracking-widest uppercase mb-2">
            ACHIEVEMENTS
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Licenses & Certifications
          </h2>
          <div className="w-16 h-1 bg-[#ff2a2a] mx-auto rounded-full"></div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificatesData.map((cert) => (
            <div 
              key={cert.id}
              className="group relative bg-[#2d0c11]/40 border border-red-950/60 rounded-2xl p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-[#ff2a2a]/50 hover:shadow-[0_10px_30px_rgba(255,42,42,0.15)] flex flex-col justify-between"
            >
              <div>
                {/* Decorative Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl bg-[#3d1218] flex items-center justify-center mb-6 text-[#ff2a2a] border border-red-900/30 group-hover:bg-[#ff2a2a] group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.174c-.053-.462-.037-.933.048-1.399L6.124 3.25A2.25 2.25 0 018.341 1.5H15.66a2.25 2.25 0 012.217 1.75l1.816 5.525c.085.466.101.937.048 1.399L18.3 18.75A2.25 2.25 0 0116.084 20.5H7.916a2.25 2.25 0 01-2.217-1.75L4.26 10.174z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 10.5h6M9 13.5h6" />
                  </svg>
                </div>

                {/* Content */}
                <span className="text-xs text-gray-400 font-medium tracking-wider uppercase block mb-1">
                  {cert.issuer}
                </span >
                <h3 className="text-xl font-bold text-gray-100 group-hover:text-white transition-colors mb-3 line-clamp-2">
                  {cert.title}
                </h3>
              </div>

              {/* Bottom Actions */}
              <div className="mt-8 pt-4 border-t border-red-950/40 flex items-center justify-between">
                <span className="text-sm text-gray-500 font-semibold">{cert.date}</span>
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#ff2a2a] hover:text-white transition-colors group/btn"
                >
                  View Certificate 
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}