import React, { useState } from 'react';
import { 
  Code2, FileCode, Layout, Zap, Server, Globe, 
  Palette, Sparkles, Database, Network, GitBranch, GitFork, Cpu, Wrench, Filter
} from 'lucide-react';
import { skills } from '../../data/portfolioData';
import { GlassCard } from '../common/GlassCard';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Backend / AI', 'Frontend', 'Database', 'Tools & Methodology'];

  const iconMap = {
    Code2, FileCode, Layout, Zap, Server, Globe, 
    Palette, Sparkles, Database, Network, GitBranch, GitFork, Cpu
  };

  const filteredSkills = skills.filter(skill => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Backend / AI') return skill.category.includes('Backend') || skill.category.includes('AI') || skill.name === 'Python';
    if (activeCategory === 'Frontend') return skill.category.includes('Frontend') || skill.category.includes('Styling') || skill.name === 'JavaScript';
    if (activeCategory === 'Database') return skill.category.includes('Database') || skill.category.includes('Architecture');
    if (activeCategory === 'Tools & Methodology') return skill.category.includes('Tool') || skill.category.includes('Methodology');
    return true;
  });

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-sky-500/10 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3 border border-sky-500/20">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Architecture & Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical <span className="text-gradient-cyan">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-sky-400 to-emerald-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 font-bold shadow-lg shadow-sky-500/20 scale-105'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {filteredSkills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon] || Code2;
            const isBMad = skill.name === 'BMad Method';

            return (
              <GlassCard
                key={index}
                accent={isBMad ? 'emerald' : 'cyan'}
                className={`p-5 text-center flex flex-col items-center justify-between space-y-3 group ${
                  isBMad ? 'border-emerald-500/40 bg-emerald-950/20' : ''
                }`}
              >
                <div className={`p-3.5 rounded-2xl transition-all duration-300 group-hover:scale-110 ${
                  isBMad
                    ? 'bg-gradient-to-tr from-emerald-400 to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/30'
                    : 'bg-slate-800/90 text-sky-400 border border-slate-700/80 group-hover:border-sky-400/50 group-hover:text-white'
                }`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wide">
                    {skill.name}
                  </h3>
                  <span className="text-[11px] font-mono text-slate-400 block mt-0.5">
                    {skill.category}
                  </span>
                </div>

                <div className="w-full space-y-1 pt-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Proficiency</span>
                    <span className={isBMad ? 'text-emerald-400 font-bold' : 'text-sky-400'}>{skill.level}</span>
                  </div>
                  <div className="w-full bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        isBMad
                          ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                          : 'bg-gradient-to-r from-sky-400 to-indigo-400'
                      }`}
                      style={{ width: skill.level === 'Specialist' ? '100%' : skill.level === 'Advanced' ? '92%' : '82%' }}
                    />
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>

      </div>
    </section>
  );
}
