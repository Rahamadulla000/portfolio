import React from 'react';
import { User, Cpu, Code2, Layers, CheckCircle2, ShieldCheck, Terminal } from 'lucide-react';
import { personalDetails } from '../../data/portfolioData';
import { GlassCard } from '../common/GlassCard';

export function AboutSection() {
  return (
    <section id="about" className="py-20 relative bg-dark-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <User className="w-3.5 h-3.5" />
            <span>Executive Bio & Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Bio Card */}
          <div className="lg:col-span-7">
            <GlassCard className="h-full flex flex-col justify-between p-6 sm:p-8" accent="cyan">
              <div className="space-y-5">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <Code2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Full Stack & AI Engineer</h3>
                    <span className="text-xs font-mono text-emerald-400">Production Web & Intelligent Applications</span>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
                  {personalDetails.bio}
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-300">
                  <div className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm text-slate-200">Scalable Python Microservices</span>
                  </div>
                  <div className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm text-slate-200">FastAPI & Django REST APIs</span>
                  </div>
                  <div className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm text-slate-200">Modern React SPA Engineering</span>
                  </div>
                  <div className="flex items-center space-x-2.5 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm text-slate-200">MySQL Database Optimization</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* BMad Method Highlight Card */}
          <div className="lg:col-span-5">
            <GlassCard className="h-full border-emerald-500/40 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-emerald-950/30 p-6 sm:p-8" accent="emerald">
              <div className="space-y-5">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Cpu className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest block">Software Methodology</span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">The BMad Method</h3>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  I specialize in applying the <strong className="text-emerald-400 font-bold">BMad Method</strong> for disciplined software planning, architecture invariant preservation, and structured development loops.
                </p>

                <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-300">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
                    <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Rigorous PRD & Requirements Discovery</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
                    <Layers className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Architectural Spine & Invariants First</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-3">
                    <Terminal className="w-4 h-4 text-indigo-400 shrink-0" />
                    <span>Test-Driven Verification & Continuous Iteration</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
}
