import React from 'react';
import { FolderGit2, ExternalLink, Github, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { projects } from '../../data/portfolioData';
import { GlassCard } from '../common/GlassCard';

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative bg-dark-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-emerald-500/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Production Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-sky-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <GlassCard key={project.id} className="flex flex-col justify-between h-full group p-0 border-slate-800/80">
              
              {/* Image Preview Container */}
              <div className="relative h-52 sm:h-56 w-full overflow-hidden rounded-t-2xl">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a12] via-[#070a12]/40 to-transparent" />
                
                {/* Project Badge */}
                <div className="absolute top-3 left-3 bg-[#070a12]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-mono text-emerald-400 flex items-center space-x-1.5 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  <span className="font-semibold">Case Study 0{project.id}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-xl font-extrabold text-white group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags & Action Buttons */}
                <div className="space-y-4 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className={`text-[11px] px-2.5 py-1 rounded-lg font-mono border ${
                          tech === 'BMad Method'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-bold'
                            : 'bg-slate-900/80 text-slate-300 border-slate-800'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-3 pt-3 border-t border-slate-800/80">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-sky-400/50 text-xs font-bold text-slate-200 flex items-center justify-center space-x-2 transition-all hover:scale-[1.02]"
                    >
                      <Github className="w-4 h-4 text-sky-400" />
                      <span>Source Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-sky-500/10 hover:from-emerald-500/20 hover:to-sky-500/20 border border-emerald-500/30 text-xs font-bold text-emerald-400 flex items-center justify-center space-x-1.5 transition-all hover:scale-[1.02]"
                    >
                      <span>Preview</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>

            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
}
