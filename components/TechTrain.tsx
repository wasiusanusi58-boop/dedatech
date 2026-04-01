import React from 'react';
import { Zap, Code2, GitBranch, Mic, Box } from 'lucide-react';

// Inline SVG logos for AI developer tools
const ClaudeCodeLogo = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#D97706" />
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GeminiCLILogo = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gemini-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="50%" stopColor="#9B72FF" />
        <stop offset="100%" stopColor="#FF4081" />
      </linearGradient>
    </defs>
    <path d="M12 2C12 7.5 7.5 12 2 12c5.5 0 10 4.5 10 10 0-5.5 4.5-10 10-10C16.5 12 12 7.5 12 2z" fill="url(#gemini-grad)" />
  </svg>
);

const OllamaLogo = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="7" r="3" fill="#10B981" />
    <circle cx="15" cy="7" r="3" fill="#10B981" />
    <path d="M6 12c0 3.314 2.686 6 6 6s6-2.686 6-6H6z" fill="#10B981" />
    <circle cx="9" cy="7.5" r="1" fill="white" />
    <circle cx="15" cy="7.5" r="1" fill="white" />
  </svg>
);

const OpenCodeLogo = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="3" width="20" height="18" rx="3" stroke="#6366F1" strokeWidth="1.5" />
    <path d="M7 9l-3 3 3 3M17 9l3 3-3 3M13 7l-2 10" stroke="#6366F1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12.5l1-1.5" stroke="#FACC15" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const LLMCLILogo = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="20" height="16" rx="2" fill="#1E293B" />
    <path d="M6 9l2 3-2 3" stroke="#00F2FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11 15h6" stroke="#00F2FF" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

interface LucideTechEntry {
  name: string;
  isLucide: true;
  LucideIcon: React.FC<{ size?: number; strokeWidth?: number }>;
  color: string;
}

interface SvgTechEntry {
  name: string;
  isLucide: false;
  Icon: React.FC;
  color: string;
}

type TechEntry = LucideTechEntry | SvgTechEntry;

const TECH_STACK: TechEntry[] = [
  { name: 'Fast API', LucideIcon: Zap, color: 'text-emerald-500', isLucide: true },
  { name: 'Python', LucideIcon: Code2, color: 'text-blue-500', isLucide: true },
  { name: 'n8n', LucideIcon: GitBranch, color: 'text-orange-500', isLucide: true },
  { name: 'Voiceflow', LucideIcon: Mic, color: 'text-indigo-500', isLucide: true },
  { name: 'Docker', LucideIcon: Box, color: 'text-blue-400', isLucide: true },
  { name: 'Claude Code', Icon: ClaudeCodeLogo, color: 'text-amber-600', isLucide: false },
  { name: 'Gemini CLI', Icon: GeminiCLILogo, color: 'text-purple-500', isLucide: false },
  { name: 'Ollama', Icon: OllamaLogo, color: 'text-emerald-500', isLucide: false },
  { name: 'OpenCode', Icon: OpenCodeLogo, color: 'text-indigo-400', isLucide: false },
  { name: 'LLM CLI', Icon: LLMCLILogo, color: 'text-cyan-400', isLucide: false },
];

const TechTrain: React.FC = () => {
  const duplicatedTech = [...TECH_STACK, ...TECH_STACK, ...TECH_STACK, ...TECH_STACK];

  return (
    <div className="w-full bg-white py-12 border-y border-brand-border/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-navy/30 text-center">
          Core Technology Stack &amp; Orchestration Tools
        </p>
      </div>

      <div className="mask-marquee relative flex overflow-hidden">
        <div className="flex animate-infinite-scroll whitespace-nowrap py-4 hover:[animation-play-state:paused]">
          {duplicatedTech.map((tech, index) => {
            const IconComponent = tech.isLucide
              ? (tech as LucideTechEntry).LucideIcon
              : (tech as SvgTechEntry).Icon;
            return (
              <div
                key={`${tech.name}-${index}`}
                className="flex items-center gap-4 mx-8 px-8 py-4 bg-brand-slate border border-brand-border rounded-2xl group hover:border-brand-accent/40 hover:shadow-xl hover:shadow-brand-accent/5 transition-all duration-300 cursor-default"
              >
                <div className={`${tech.color} p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform duration-500 flex items-center justify-center`}>
                  {tech.isLucide
                    ? <IconComponent size={24} strokeWidth={2} />
                    : <IconComponent />
                  }
                </div>
                <span className="text-brand-navy font-display font-bold tracking-tight text-lg">
                  {tech.name}
                </span>
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default TechTrain;