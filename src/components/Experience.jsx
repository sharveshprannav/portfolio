import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Web Development Intern',
      company: 'Fironix Technology (Startup)',
      duration: 'Current',
      details: [
        'Assisting in website development activities and contributing to real-world development processes.',
        'Collaborating with development teams while learning industry-standard practices.'
      ]
    },
    {
      role: 'Software Development Intern',
      company: 'Encapsulate IT',
      duration: '21 Days',
      details: [
        'Gained practical exposure to SQL database management, SQLite operations, and Python-SQL connectivity.',
        'Applied database query optimization concepts and strengthened understanding of the software development workflow.',
        'Developed skills in database handling, query writing, and data retrieval techniques.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-[#050505]">
      {/* Background glow */}
      <div className="absolute right-1/4 bottom-1/4 w-96 h-96 rounded-full bg-[#1f3864]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 04. JOURNEY</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Internship Experience</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-[#1f3864]/40 ml-4 md:ml-8 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline dot icon */}
              <div className="absolute -left-[17px] top-1.5 h-8 w-8 rounded-full bg-[#121212] border border-[#1f3864] flex items-center justify-center text-gray-400 group-hover:text-[#4da8ff] group-hover:border-[#4da8ff] transition-all duration-300">
                <Briefcase size={14} />
              </div>

              {/* Experience Card Content */}
              <div className="p-6 rounded bg-[#121212]/30 border border-transparent group-hover:border-[#1f3864]/40 group-hover:bg-[#121212]/50 transition-all duration-300 shadow-md">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-[#4da8ff] transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-mono text-gray-400 mt-0.5">{exp.company}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#0d1b2a] border border-[#1f3864]/40 text-xs font-mono text-[#4da8ff] self-start whitespace-nowrap">
                    <Calendar size={12} /> {exp.duration}
                  </span>
                </div>

                {/* Details Bullets */}
                <ul className="space-y-3">
                  {exp.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-3 text-sm md:text-base text-gray-300 leading-relaxed font-light">
                      <CheckCircle2 size={16} className="text-[#4da8ff] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
