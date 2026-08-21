import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { experience } from '../../data/portfolioData';
import { GlassCard } from '../common/GlassCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative bg-dark-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-indigo-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Career History</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-400 to-sky-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {experience.map((exp, idx) => (
            <GlassCard key={idx} className="border-l-4 border-l-sky-400 p-6 sm:p-8" accent="indigo">
              <div className="space-y-4">
                
                {/* Company & Role Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="text-sky-400 font-bold text-sm mt-0.5">
                        {exp.company}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-xs font-mono text-slate-400">
                    <span className="flex items-center space-x-1.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                      <span>{exp.location}</span>
                    </span>
                  </div>
                </div>

                {/* Highlights List */}
                <div className="space-y-3 pt-2">
                  {exp.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start space-x-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                      <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

              </div>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
}
