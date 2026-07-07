import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Globe, Award, Sparkles, BookOpen } from 'lucide-react';

export default function About() {
  const interests = [
    'Artificial Intelligence', 'Machine Learning', 'Software Engineering',
    'Data Analysis', 'Game Development', 'Chess', 'Technology Research'
  ];

  const softSkills = [
    'Quick Learner', 'Problem Solving', 'Leadership', 'Team Collaboration',
    'Adaptability', 'Time Management', 'Decision Making', 'Logical Thinking'
  ];

  const languages = [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'German', level: 'Basic' }
  ];

  return (
    <section id="about" className="py-24 relative bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 01. PROFILE</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">About Me</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Detailed Narrative & Bio */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gray-300 space-y-6 text-base md:text-lg leading-relaxed font-sans font-light"
            >
              <p>
                I am an <strong className="text-white font-medium">Artificial Intelligence & Machine Learning undergraduate</strong> at <strong className="text-white font-medium">SNS College of Technology</strong> with a strong foundation in Python, C, SQL, and core machine learning algorithms. My path is driven by a passion for solving complex computational problems and building robust software solutions.
              </p>
              <p>
                Through hands-on internships at <strong className="text-[#4da8ff] font-medium">Encapsulate IT</strong> and <strong className="text-[#4da8ff] font-medium">Fironix Technology</strong>, I've gained valuable exposure to database optimization, SQL-Python integration, and standard agile web development workflows.
              </p>
              <p>
                I am recognized for my quick learning adaptability, problem-solving skills, and active engagement in hackathons, community volunteering, and competitive programming. I'm actively seeking opportunities to apply my engineering knowledge to production-grade applications.
              </p>
            </motion.div>

            {/* Grid of interest tags */}
            <div className="mt-8">
              <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Brain size={16} className="text-[#4da8ff]" /> Areas of Interest
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded bg-[#121212] border border-[#1f3864]/40 text-xs font-mono text-gray-300 hover:border-[#4da8ff] hover:text-white transition-colors duration-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Profile Card / Sub-Skills */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded bg-[#121212]/50 border border-[#1f3864]/30 hover:border-[#4da8ff]/30 transition-all duration-300 relative overflow-hidden group shadow-xl"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                <Sparkles size={80} className="text-[#4da8ff]" />
              </div>

              {/* Graphic Profile Photo Placeholder */}
              <div className="flex items-center gap-5 mb-8">
                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-[#0d1b2a] via-[#1f3864] to-[#4da8ff] flex items-center justify-center text-white text-xl font-bold font-display shadow-lg shadow-[#4da8ff]/10">
                  SS
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Sharveshprannav S</h4>
                  <p className="text-xs font-mono text-gray-400">Anna Univ B.Tech AI & ML</p>
                </div>
              </div>

              {/* Soft Skills */}
              <div className="mb-6">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Award size={14} className="text-[#4da8ff]" /> Core Attributes
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {softSkills.map((ski, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs font-sans text-gray-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#4da8ff]" />
                      <span>{ski}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="border-t border-[#1f3864]/20 pt-4">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Globe size={14} className="text-[#4da8ff]" /> Languages Known
                </h4>
                <div className="flex justify-between items-center text-xs font-mono text-gray-300">
                  {languages.map((lang, index) => (
                    <div key={index} className="flex flex-col">
                      <span className="text-white font-medium">{lang.name}</span>
                      <span className="text-[10px] text-gray-500">{lang.level}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
