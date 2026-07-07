import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Settings2, Globe2 } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="text-[#4da8ff]" size={20} />,
      skills: [
        { name: 'Python', rating: 'Advanced' },
        { name: 'C', rating: 'Intermediate' },
        { name: 'SQL', rating: 'Intermediate' },
        { name: 'Java', rating: 'Basic' }
      ]
    },
    {
      title: 'Core Areas',
      icon: <Cpu className="text-[#4da8ff]" size={20} />,
      skills: [
        { name: 'Machine Learning', rating: 'Core' },
        { name: 'Data Analysis', rating: 'Core' },
        { name: 'DBMS (Database Management)', rating: 'Core' },
        { name: 'Operating Systems', rating: 'Intermediate' },
        { name: 'Software Development', rating: 'Fundamentals' }
      ]
    },
    {
      title: 'Tools & Platforms',
      icon: <Settings2 className="text-[#4da8ff]" size={20} />,
      skills: [
        { name: 'GitHub', rating: 'Active' },
        { name: 'LeetCode', rating: '225+ Solved' },
        { name: 'FlutterFlow', rating: 'UI Dev' },
        { name: 'Unity', rating: 'Basic' },
        { name: 'Unreal Engine', rating: 'Learning' },
        { name: 'Blender', rating: 'Basic' }
      ]
    },
    {
      title: 'Web & Engineering',
      icon: <Globe2 className="text-[#4da8ff]" size={20} />,
      skills: [
        { name: 'HTML', rating: 'Basic' },
        { name: 'Website Dev Concepts', rating: 'Intermediate' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-[#0a0a0a]">
      {/* Background radial accent */}
      <div className="absolute left-1/4 bottom-0 w-80 h-80 rounded-full bg-[#0d1b2a]/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 03. CAPABILITIES</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Technical Skills</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 md:p-8 rounded bg-[#121212]/45 border border-[#1f3864]/20 hover:border-[#4da8ff]/30 hover:bg-[#121212]/75 transition-all duration-300 shadow-lg glow-card"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#1f3864]/25">
                {cat.icon}
                <h3 className="text-lg md:text-xl font-display font-bold text-white tracking-wide">
                  {cat.title}
                </h3>
              </div>

              {/* Skills Sub-list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex justify-between items-center p-3 rounded bg-[#0a0a0a]/60 border border-[#1f3864]/10 hover:border-[#4da8ff]/20 transition-all duration-200"
                  >
                    <span className="text-sm font-sans font-medium text-gray-200">
                      {skill.name}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#1f3864]/30 border border-[#1f3864]/40 text-[10px] font-mono text-[#4da8ff] tracking-tight">
                      {skill.rating}
                    </span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
