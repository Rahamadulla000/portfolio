import React from 'react';

export function GlassCard({ children, className = '', hoverEffect = true, accent = 'cyan' }) {
  const accentGlowMap = {
    cyan: 'bg-cyan-500/10',
    emerald: 'bg-emerald-500/10',
    indigo: 'bg-indigo-500/10',
    amber: 'bg-amber-500/10'
  };

  const glowBg = accentGlowMap[accent] || accentGlowMap.cyan;

  return (
    <div
      className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 ${
        hoverEffect ? 'glass-card-hover' : ''
      } ${className}`}
    >
      <div className={`absolute -right-16 -top-16 w-40 h-40 ${glowBg} rounded-full blur-3xl pointer-events-none`} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
