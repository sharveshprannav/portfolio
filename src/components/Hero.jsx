import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import ThreeScene from './ThreeScene';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a] to-[#050505]"
    >
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-64 h-64 md:w-96 md:h-96 rounded-full bg-[#1f3864] opacity-[0.08] blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#0d1b2a] opacity-[0.12] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full z-10">
        
        {/* Texts and CTA Column */}
        <motion.div
          className="lg:col-span-7 flex flex-col justify-center text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Accent Mini Tag */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-4">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4da8ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4da8ff]"></span>
            </span>
            <span className="text-xs md:text-sm font-mono tracking-widest text-[#4da8ff] uppercase uppercase-spacing">
              Available for Internships & Projects
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white mb-4 leading-none"
          >
            Sharveshprannav S
          </motion.h1>

          {/* Title */}
          <motion.h2
            variants={itemVariants}
            className="text-lg md:text-2xl font-mono text-gray-300 mb-6 font-semibold flex items-center gap-2"
          >
            <span className="text-[#4da8ff]">&gt;_</span> AI & ML Undergraduate <span className="text-gray-500">|</span> Software Engineering Enthusiast
          </motion.h2>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-gray-400 font-sans max-w-xl mb-8 leading-relaxed font-light"
          >
            Passionate about modern software architectures, data intelligence, and interactive game systems. Building bridges between Artificial Intelligence and daily engineering workflows.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center mb-8 pointer-events-auto"
          >
            <a
              href="#contact"
              className="px-6 py-3 rounded bg-transparent border border-[#1f3864] text-white hover:bg-[#1f3864]/30 hover:border-[#4da8ff] transition-all duration-300 font-medium text-sm flex items-center gap-2 glow-on-hover cursor-pointer"
            >
              Contact Me <ArrowRight size={16} />
            </a>
            
            <a
              href="/Sharveshprannav_S_Resume.pdf"
              download="Sharveshprannav_S_Resume.pdf"
              className="px-6 py-3 rounded bg-[#1f3864] hover:bg-[#2c4e85] text-white transition-all duration-300 font-medium text-sm flex items-center gap-2 hover:translate-y-[-2px] cursor-pointer"
            >
              <Download size={16} /> Resume PDF
            </a>
          </motion.div>

          {/* Social Profiles */}
          <motion.div variants={itemVariants} className="flex gap-5 items-center pointer-events-auto">
            <a
              href="https://github.com/sharveshprannav"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Account"
              className="text-gray-400 hover:text-[#4da8ff] transition-colors duration-300 hover:scale-110"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Account"
              className="text-gray-400 hover:text-[#4da8ff] transition-colors duration-300 hover:scale-110"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://leetcode.com/u/sharveshprannav/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Account"
              className="text-gray-400 hover:text-[#4da8ff] font-mono font-bold text-sm tracking-tighter hover:scale-110 transition-transform duration-300"
            >
              LeetCode
            </a>
          </motion.div>
        </motion.div>

        {/* 3D Visual Column */}
        <motion.div
          className="lg:col-span-5 flex justify-center items-center h-full relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
          {/* Subtle Ambient Radial Highlight behind the Canvas */}
          <div className="absolute inset-0 bg-radial from-[#1f3864]/20 via-transparent to-transparent opacity-60 z-0 pointer-events-none rounded-full blur-2xl" />
          <ThreeScene />
        </motion.div>

      </div>

      {/* Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40 animate-bounce">
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
        <div className="w-[1px] h-6 bg-white" />
      </div>
    </section>
  );
}
