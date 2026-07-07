import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Calendar, Award } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      institution: 'SNS College of Technology',
      degree: 'Bachelor of Technology (B.Tech.) — Artificial Intelligence & Machine Learning',
      affiliation: 'Anna University Affiliated',
      timeline: '2024 - 2028 (Expected)',
      details: 'Relevant coursework: Machine Learning, Deep Learning, Data Analysis, Database Management Systems, Operating Systems, Programming Fundamentals.',
      highlights: 'Active learning pathway focusing on modern neural architectures and system logic.'
    },
    {
      institution: 'Government Higher Secondary School, Gudimangalam',
      degree: 'Higher Secondary Education (12th Standard)',
      affiliation: 'State Board',
      timeline: 'Completed 2024',
      details: 'Scored 76.16% in major curriculum.',
      highlights: 'Scholarship recipient for academic excellence and performance.'
    },
    {
      institution: 'Government Higher Secondary School, Gudimangalam',
      degree: 'SSLC (10th Standard)',
      affiliation: 'State Board',
      timeline: 'Completed 2022',
      details: 'Scored 68.2% with active participation in foundational sciences.',
      highlights: 'School-level Drawing Competition winner (First Prize) during secondary studies.'
    }
  ];

  return (
    <section id="education" className="py-24 relative bg-[#050505]">
      {/* Background radial accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#1f3864]/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 02. PATHWAY</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Education</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-[#1f3864]/40 ml-4 md:ml-8 space-y-12">
          {educationList.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Node Icon Ball */}
              <div className="absolute -left-[17px] top-1.5 h-8 w-8 rounded-full bg-[#121212] border border-[#1f3864] flex items-center justify-center text-gray-400 group-hover:text-[#4da8ff] group-hover:border-[#4da8ff] transition-all duration-300 shadow shadow-[#4da8ff]/5">
                {idx === 0 ? <GraduationCap size={16} /> : <BookOpen size={14} />}
              </div>

              {/* Education Main Entry */}
              <div className="p-6 rounded bg-[#121212]/30 border border-transparent group-hover:border-[#1f3864]/45 group-hover:bg-[#121212]/60 transition-all duration-300 shadow-md">
                
                {/* Upper line: Institution and Timeline */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-[#4da8ff] transition-colors duration-300">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-mono text-gray-300 mt-1">
                      {edu.institution} <span className="text-gray-500 text-xs">({edu.affiliation})</span>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#0d1b2a] border border-[#1f3864]/50 text-xs font-mono text-[#4da8ff] whitespace-nowrap self-start">
                    <Calendar size={12} /> {edu.timeline}
                  </span>
                </div>

                {/* Details text */}
                <p className="text-gray-400 font-sans font-light text-sm md:text-base leading-relaxed mb-4">
                  {edu.details}
                </p>

                {/* Sub highlight bullet */}
                {edu.highlights && (
                  <div className="flex items-center gap-2 p-2 px-3 rounded bg-[#0a0a0a]/50 border border-[#1f3864]/20 text-xs font-mono text-gray-400 w-fit">
                    <Award size={12} className="text-[#4da8ff]" />
                    <span>{edu.highlights}</span>
                  </div>
                )}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
