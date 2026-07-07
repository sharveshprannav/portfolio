import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success, error

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('error');
      return;
    }

    setFormStatus('sending');
    // Simulate API request delay
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#050505]">
      {/* Background blur */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#1f3864]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <p className="text-[#4da8ff] font-mono text-sm tracking-wider uppercase mb-2">// 08. CONNECT</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">Get In Touch</h2>
          <div className="h-[2px] w-20 bg-[#1f3864] mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-3">Contact Information</h3>
              <p className="text-gray-400 font-sans font-light text-sm md:text-base leading-relaxed">
                Have an internship opportunity, project collaboration, or just want to connect? Drop a message or reach out via the following channels.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded bg-[#121212] border border-[#1f3864]/30 flex items-center justify-center text-[#4da8ff] group-hover:border-[#4da8ff] transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Email Me</p>
                  <a
                    href="mailto:sharveshprannav295@gmail.com"
                    className="text-sm md:text-base text-gray-200 hover:text-[#4da8ff] transition-colors font-mono"
                  >
                    sharveshprannav295@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded bg-[#121212] border border-[#1f3864]/30 flex items-center justify-center text-[#4da8ff] group-hover:border-[#4da8ff] transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Call Me</p>
                  <a
                    href="tel:+917639500692"
                    className="text-sm md:text-base text-gray-200 hover:text-[#4da8ff] transition-colors font-mono"
                  >
                    +91 76395 00692
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded bg-[#121212] border border-[#1f3864]/30 flex items-center justify-center text-[#4da8ff] group-hover:border-[#4da8ff] transition-all">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Location</p>
                  <p className="text-sm md:text-base text-gray-200 font-sans">
                    Dharapuram, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded bg-[#121212]/40 border border-[#1f3864]/20 hover:border-[#4da8ff]/20 transition-all duration-300 shadow-xl relative"
            >
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-mono text-gray-400 uppercase tracking-wider">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded bg-[#0a0a0a] border border-[#1f3864]/35 text-white font-sans text-sm focus:outline-none focus:border-[#4da8ff] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-mono text-gray-400 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-3 rounded bg-[#0a0a0a] border border-[#1f3864]/35 text-white font-sans text-sm focus:outline-none focus:border-[#4da8ff] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono text-gray-400 uppercase tracking-wider">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="Your message details here..."
                    className="w-full px-4 py-3 rounded bg-[#0a0a0a] border border-[#1f3864]/35 text-white font-sans text-sm focus:outline-none focus:border-[#4da8ff] transition-colors resize-none"
                  />
                </div>

                {/* Submit button / Feedback states */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={formStatus === 'sending' || formStatus === 'success'}
                    className="px-6 py-3 rounded bg-[#1f3864] hover:bg-[#26477d] border border-[#4da8ff]/30 text-white font-medium text-sm flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-on-hover w-full md:w-auto"
                  >
                    {formStatus === 'sending' ? (
                      <>Sending...</>
                    ) : formStatus === 'success' ? (
                      <>Sent</>
                    ) : (
                      <>
                        Send Message <Send size={15} />
                      </>
                    )}
                  </button>

                  {/* Feedback texts */}
                  {formStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-green-400 text-xs font-mono"
                    >
                      <CheckCircle2 size={16} /> Message sent successfully!
                    </motion.div>
                  )}

                  {formStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-red-400 text-xs font-mono"
                    >
                      <AlertCircle size={16} /> Please fill out all fields.
                    </motion.div>
                  )}
                </div>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
