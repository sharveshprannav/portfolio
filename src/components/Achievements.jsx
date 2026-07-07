import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, PenTool, ShieldAlert, Heart, Zap, Terminal } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: 'Zonal Level Tennis Runner-Up',
      sub: 'College Level Tennis Participant',
      desc: 'Represented SNS College of Technology in zonal tennis tournaments, securing runner-up position.',
      icon: <Trophy className="text-yellow-500" size={20} />
    },
    {
      title: 'Tamil Poetry Competition — Second Prize',
      sub: 'Udumalpet Regional Meet',
      desc: 'Awarded regional second prize for excellence in Tamil creative writing and poetic compilation.',
      icon: <PenTool className="text-amber-500" size={20} />
    },
    {
      title: 'NSS Volunteer & Community Service',
      sub: 'National Service Scheme',
      desc: 'Contributed to community service, social awareness programs, and volunteer initiatives. Developed sustained project coordination and teamwork qualities.',
      icon: <Heart className="text-rose-500" size={20} />
    },
    {
      title: 'School-Level Drawing Competition — First Prize',
      sub: 'Secondary Education Milestone',
      desc: 'Recognized with first prize for artistic rendition and sketching in high school.',
      icon: <Trophy className="text-yellow-600" size={20} />
    }
  ];

  const workshops = [
    { name: 'AI Chatbot Development Workshop', desc: 'Hands-on training building automated conversation flow architectures.' },
    { name: 'Cybersecurity Workshop', desc: 'Learned concepts of network scanning, data encryption, and system threat analysis.' },
    { name: 'Technical Workshops on AI & Emerging Tech', desc: 'Focusing on LLM agents, deep learning networks, and cloud integrations.' }
  ];

  return (
    <section id="achievements" className="py-24 relative bg-[#0a0a0a]">
      {/* Dynamic background blur */}
      <div className="absolute left-1/3 top-1/2 w-64 h-64 rounded-full bg-[#1f3864]/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 07. RECONCILIATION</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Achievements & Activism</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Achievements Grid */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-4">
              <Zap size={16} className="text-[#4da8ff]" /> Key Achievements
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((ach, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-5 rounded bg-[#121212]/40 border border-[#1f3864]/20 hover:border-[#4da8ff]/30 hover:bg-[#121212]/50 transition-all duration-300 flex flex-col justify-start relative group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded bg-[#0a0a0a] border border-[#1f3864]/25 shrink-0 group-hover:border-[#4da8ff]/40 transition-colors">
                      {ach.icon}
                    </div>
                    <span className="text-xs font-mono text-gray-400 uppercase tracking-wide leading-tight">
                      {ach.sub}
                    </span>
                  </div>
                  <h4 className="text-white font-sans text-sm md:text-base font-semibold group-hover:text-[#4da8ff] transition-colors leading-tight mb-2">
                    {ach.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed font-light mt-auto">
                    {ach.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Workshops & Training Timeline */}
          <div className="space-y-6">
            <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest flex items-center gap-2 mb-4">
              <Terminal size={16} className="text-[#4da8ff]" /> Workshops & Training
            </h3>

            <div className="space-y-4">
              {workshops.map((w, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="p-5 rounded bg-[#121212]/30 border border-transparent hover:border-[#1f3864]/30 hover:bg-[#121212]/50 transition-all duration-300"
                >
                  <h4 className="text-[#f3f4f6] font-display font-medium text-sm md:text-base mb-1">
                    {w.name}
                  </h4>
                  <p className="text-xs md:text-sm text-gray-400 leading-normal font-sans font-light">
                    {w.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
