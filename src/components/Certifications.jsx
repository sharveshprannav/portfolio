import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code, CheckCircle } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: 'Microsoft Azure AI Certification',
      issuer: 'Microsoft',
      status: 'Active / Credential Verified',
      accent: '#0078d4'
    },
    {
      title: 'Infosys Springboard — Data Structures & Algorithms',
      issuer: 'Infosys Springboard',
      status: 'Completed',
      accent: '#ff8c00'
    },
    {
      title: 'Multiple Coursera Certifications',
      issuer: 'Coursera',
      status: 'AI & Emerging Technologies Path',
      accent: '#0056d2'
    }
  ];

  const profiles = [
    {
      platform: 'LeetCode',
      stat: '225+ Solved',
      desc: 'Consistently practicing Data Structures & Algorithms (Arrays, Graphs, DP).',
      link: 'https://leetcode.com/u/sharveshprannav/',
      badgeColor: 'border-yellow-600/30 bg-yellow-950/15'
    },
    {
      platform: 'GitHub',
      stat: 'Active Repos',
      desc: 'Maintaining learning repositories, academic code, and internship portfolio.',
      link: 'https://github.com/sharveshprannav',
      badgeColor: 'border-neutral-700 bg-neutral-900/30'
    }
  ];

  return (
    <section id="certifications" className="py-24 relative bg-[#050505]">
      {/* Accent Background light */}
      <div className="absolute right-0 top-1/4 w-72 h-72 rounded-full bg-[#4da8ff]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 06. CREDENTIALS</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Certifications & Profiles</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Certifications Block */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Award size={16} className="text-[#4da8ff]" /> Technical Certs
            </h3>
            
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-5 rounded bg-[#121212]/40 border border-[#1f3864]/20 hover:border-[#4da8ff]/30 transition-all duration-300 shadow-md group"
                >
                  {/* Badge visual */}
                  <div
                    className="h-10 w-10 md:h-12 md:w-12 rounded-full flex items-center justify-center shrink-0 text-white font-bold opacity-80 group-hover:opacity-100 transition-opacity"
                    style={{ backgroundColor: `${cert.accent}20`, border: `1px solid ${cert.accent}40` }}
                  >
                    <CheckCircle size={18} style={{ color: cert.accent }} />
                  </div>

                  <div>
                    <h4 className="text-white font-sans text-sm md:text-base font-semibold group-hover:text-[#4da8ff] transition-colors leading-tight">
                      {cert.title}
                    </h4>
                    <p className="text-xs md:text-sm text-gray-400 mt-1 font-mono">{cert.issuer} • <span className="text-gray-500">{cert.status}</span></p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Coding Profiles Block */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Code size={16} className="text-[#4da8ff]" /> Competitive Platforms
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {profiles.map((prof, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`p-6 rounded border font-sans text-left shadow-lg transition-all duration-300 relative group glow-on-hover ${prof.badgeColor}`}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-white text-base md:text-lg font-bold">
                      {prof.platform}
                    </span>
                    <span className="px-3 py-1 font-mono text-xs text-[#4da8ff] bg-[#1f3864]/30 rounded border border-[#1f3864]/50 font-bold group-hover:shadow-[0_0_10px_rgba(77,168,255,0.2)]">
                      {prof.stat}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-light mb-4">
                    {prof.desc}
                  </p>
                  <a
                    href={prof.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4da8ff] hover:text-white transition-colors duration-200"
                  >
                    View Account &rarr;
                  </a>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
