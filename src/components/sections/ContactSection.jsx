import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { personalDetails } from '../../data/portfolioData';
import { GlassCard } from '../common/GlassCard';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 relative bg-dark-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <Mail className="w-3.5 h-3.5" />
            <span>Recruiter & Client Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Contact <span className="text-gradient">Candidate</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details & Social Profiles Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <GlassCard className="p-6 sm:p-8 space-y-6" accent="cyan">
              
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Responds within 24 hours</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Direct Outreach Channels
                </h3>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed font-normal">
                Open for full-time engineering roles, high-impact contract opportunities, and technical collaborations.
              </p>

              {/* Direct Info List */}
              <div className="space-y-3 pt-2">
                <a
                  href={`mailto:${personalDetails.email}`}
                  className="flex items-center space-x-4 p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-sky-400/50 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block font-mono">Direct Email</span>
                    <span className="text-sm font-semibold text-white group-hover:text-sky-400 transition-colors">
                      {personalDetails.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${personalDetails.phone}`}
                  className="flex items-center space-x-4 p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 transition-all group"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block font-mono">Phone Number</span>
                    <span className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                      {personalDetails.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-400 block font-mono">Location</span>
                    <span className="text-sm font-semibold text-white">
                      {personalDetails.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block">
                  Verify Professional Profiles
                </span>
                <div className="flex items-center space-x-3">
                  <a
                    href={personalDetails.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-sky-400/50 text-slate-200 hover:text-white flex items-center justify-center space-x-2 text-xs font-bold transition-all"
                  >
                    <Github className="w-4 h-4 text-sky-400" />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href={personalDetails.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 text-slate-200 hover:text-white flex items-center justify-center space-x-2 text-xs font-bold transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-emerald-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

            </GlassCard>
          </div>

          {/* Contact Form Right Column */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 sm:p-8" accent="emerald">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Message Delivered!</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you for reaching out. RAHAMADULLA.M will review your message and respond promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">Send Direct Message</h3>
                    <p className="text-xs text-slate-400 font-mono mt-1">Recruiter & Client Inquiry Form</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Name <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Sarah Jenkins (Recruiter)"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-sky-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">
                        Your Email <span className="text-sky-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-sky-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Full Stack / AI Developer Role Opportunity"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-sky-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Message <span className="text-sky-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hello RAHAMADULLA, we reviewed your portfolio and would like to discuss..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-sky-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 hover:brightness-110 shadow-xl shadow-sky-500/20 flex items-center justify-center space-x-2 transition-all hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message to Candidate</span>
                  </button>
                </form>
              )}

            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
