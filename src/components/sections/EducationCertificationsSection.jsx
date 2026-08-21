import React from 'react';
import { GraduationCap, Award, Calendar, Building, Sparkles, CheckCircle2 } from 'lucide-react';
import { education, certification } from '../../data/portfolioData';
import { GlassCard } from '../common/GlassCard';

export function EducationCertificationsSection() {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-emerald-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic & Technical Verification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-sky-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Education Card */}
          <GlassCard className="h-full border-t-4 border-t-emerald-400 flex flex-col justify-between p-6 sm:p-8" accent="emerald">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-slate-900 px-3.5 py-1.5 rounded-xl border border-slate-800 font-semibold">
                  {education.year}
                </span>
              </div>

              <div>
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Academic Qualification</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {education.degree}
                </h3>
              </div>

              <div className="flex items-center space-x-2.5 text-slate-300 text-sm pt-4 border-t border-slate-800/80">
                <Building className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-semibold">{education.university}</span>
              </div>

            </div>
          </GlassCard>

          {/* Certification Card */}
          <GlassCard className="h-full border-t-4 border-t-sky-400 flex flex-col justify-between p-6 sm:p-8" accent="cyan">
            <div className="space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  <Award className="w-7 h-7" />
                </div>
                <span className="text-xs font-mono text-sky-400 bg-slate-900 px-3.5 py-1.5 rounded-xl border border-slate-800 flex items-center space-x-1.5 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Certification</span>
                </span>
              </div>

              <div>
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest block mb-1">Professional Certification</span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {certification.title}
                </h3>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800/80">
                <div className="flex items-center space-x-2.5 text-slate-300 text-sm">
                  <Building className="w-4 h-4 text-sky-400 shrink-0" />
                  <span className="font-semibold">{certification.academy}</span>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-1">
                  {certification.technologies.map((tech, i) => (
                    <span key={i} className="text-xs px-3 py-1 rounded-xl bg-slate-900/90 text-sky-300 border border-slate-800 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </GlassCard>

        </div>

      </div>
    </section>
  );
}
