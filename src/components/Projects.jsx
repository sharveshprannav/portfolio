import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Lightbulb, CheckSquare, Sparkles } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Pet Care Assistance Platform',
      type: 'Team Project',
      platform: 'FlutterFlow',
      description: 'Developed a comprehensive, mobile-friendly platform aimed at helping pet owners monitor and manage pet well-being, dietary requirements, and health schedules.',
      bullets: [
        'Active contributor in core project planning, UI mockup designing, and interactive workflows.',
        'Collaborated with team developers to deliver features using modern AI-assisted development systems.',
        'Structured database architectures and state systems inside FlutterFlow.'
      ],
      technologies: ['FlutterFlow', 'AI-assisted Dev Tools', 'Database Design']
    }
  ];

  return (
    <section id="projects" className="py-24 relative bg-[#0a0a0a]">
      {/* Background glow shadow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#1f3864]/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 05. CREATIVE WORK</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Projects</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 md:p-8 rounded bg-[#121212]/40 border border-[#1f3864]/20 hover:border-[#4da8ff]/30 hover:bg-[#121212]/60 transition-all duration-300 relative overflow-hidden group shadow-xl"
            >
              {/* Dynamic light highlight strip on top */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#4da8ff] to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Card Meta Row */}
              <div className="flex flex-wrap gap-2 items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-widest text-[#4da8ff] uppercase bg-[#1f3864]/20 px-2 py-0.5 rounded border border-[#1f3864]/40">
                  {proj.type}
                </span>
                <span className="text-xs font-mono text-gray-500">{proj.platform}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-[#4da8ff] transition-colors duration-300">
                {proj.title}
              </h3>

              {/* Main description */}
              <p className="text-[#9ca3af] font-sans font-light text-sm md:text-base leading-relaxed mb-6">
                {proj.description}
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-3 mb-6">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                  <CheckSquare size={13} className="text-[#4da8ff]" /> Core Contributions
                </h4>
                <ul className="space-y-2 pl-4">
                  {proj.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-xs md:text-sm text-gray-300 font-sans font-light list-disc">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1f3864]/10">
                {proj.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded bg-[#0a0a0a] border border-[#1f3864]/30 text-xs font-mono text-gray-300 hover:text-white hover:border-[#4da8ff] transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
