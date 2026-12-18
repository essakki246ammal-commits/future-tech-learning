import React, { useState } from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Megaphone,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { SkillCourse } from '../types';

interface SkillIllustrationProps {
  skill: SkillCourse;
  className?: string;
}

function getIcon(skillId: string) {
  switch (skillId) {
    case 'web-development':
      return <Code2 className="h-7 w-7 text-cyan-300" />;
    case 'python-programming':
      return <Terminal className="h-7 w-7 text-indigo-300" />;
    case 'java-programming':
      return <Cpu className="h-7 w-7 text-violet-300" />;
    case 'artificial-intelligence':
      return <BrainCircuit className="h-7 w-7 text-cyan-300" />;
    case 'machine-learning':
      return <BrainCircuit className="h-7 w-7 text-violet-300" />;
    case 'ui-ux-design':
      return <Layout className="h-7 w-7 text-cyan-300" />;
    case 'cybersecurity':
      return <ShieldCheck className="h-7 w-7 text-indigo-300" />;
    case 'cloud-computing':
      return <Cloud className="h-7 w-7 text-cyan-300" />;
    case 'data-science':
      return <Database className="h-7 w-7 text-violet-300" />;
    default:
      return <Megaphone className="h-7 w-7 text-indigo-300" />;
  }
}

export const SkillIllustration: React.FC<SkillIllustrationProps> = ({ skill, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (skill.visualAsset && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0A1128] ${className}`}>
        <img
          src={skill.visualAsset}
          alt={`${skill.title} learning track illustration`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1226]/90 via-[#0B1226]/20 to-transparent"
        />
      </div>
    );
  }

  const gradientClass =
    skill.accentTone === 'cyan'
      ? 'from-slate-900 via-[#0C1D3A] to-cyan-950/70'
      : skill.accentTone === 'violet'
      ? 'from-slate-900 via-[#17123B] to-violet-950/70'
      : 'from-slate-900 via-[#0E1838] to-indigo-950/70';

  return (
    <div
      className={`relative flex items-center justify-between overflow-hidden bg-gradient-to-br ${gradientClass} p-5 ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 140"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <defs>
          <pattern id={`grid-${skill.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.35)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="240" height="140" fill={`url(#grid-${skill.id})`} />
        <circle cx="195" cy="34" r="46" fill="rgba(6,182,212,0.18)" />
        <circle cx="65" cy="115" r="38" fill="rgba(124,58,237,0.22)" />
      </svg>

      <div className="relative z-10 flex items-center gap-3.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-950/70">
          {getIcon(skill.id)}
        </div>
        <div>
          <p className="text-xs font-medium text-cyan-300/90">{skill.cluster}</p>
          <p className="font-mono text-xs text-slate-400 tabular-nums">{skill.totalHours}h Curriculum</p>
        </div>
      </div>
    </div>
  );
};
