import React, { useState } from 'react';
import { MEDIA_ASSETS } from './MediaAssets';

export interface FounderThemeTokens {
  cardClass: string;
  accentText: string;
  roleText: string;
  ringColor: string;
  glowBg: string;
  monogram: string;
}

export const FOUNDER_THEMES: Record<string, FounderThemeTokens> = {
  praveen: {
    cardClass:
      'border-emerald-400/45 bg-gradient-to-br from-emerald-950/60 via-[#0A1318] to-[#06090F]',
    accentText: 'text-emerald-300',
    roleText: 'text-amber-300',
    ringColor: '#10B981',
    glowBg: 'radial-gradient(circle at 50% 35%, rgba(16,185,129,0.28), transparent 70%)',
    monogram: 'PJ · MD',
  },
  sarath: {
    cardClass:
      'border-cyan-400/45 bg-gradient-to-br from-cyan-950/60 via-[#0A111D] to-[#06090F]',
    accentText: 'text-cyan-300',
    roleText: 'text-indigo-300',
    ringColor: '#06B6D4',
    glowBg: 'radial-gradient(circle at 50% 35%, rgba(6,182,212,0.3), transparent 70%)',
    monogram: 'SK · AI',
  },
  vaidehi: {
    cardClass:
      'border-rose-400/45 bg-gradient-to-br from-rose-950/55 via-[#130D17] to-[#06090F]',
    accentText: 'text-rose-300',
    roleText: 'text-emerald-300',
    ringColor: '#FB7185',
    glowBg: 'radial-gradient(circle at 50% 35%, rgba(244,63,94,0.26), transparent 70%)',
    monogram: 'VH · HR',
  },
  mukesh: {
    cardClass:
      'border-amber-400/45 bg-gradient-to-br from-amber-950/55 via-[#14100A] to-[#06090F]',
    accentText: 'text-amber-300',
    roleText: 'text-orange-300',
    ringColor: '#F59E0B',
    glowBg: 'radial-gradient(circle at 50% 35%, rgba(245,158,11,0.28), transparent 70%)',
    monogram: 'MK · OPS',
  },
  pavithra: {
    cardClass:
      'border-violet-400/45 bg-gradient-to-br from-violet-950/60 via-[#100D1B] to-[#06090F]',
    accentText: 'text-violet-300',
    roleText: 'text-teal-300',
    ringColor: '#A855F7',
    glowBg: 'radial-gradient(circle at 50% 35%, rgba(168,85,247,0.28), transparent 70%)',
    monogram: 'PV · QC',
  },
};

export const FounderAvatarPortrait: React.FC<{ id: string; name: string }> = ({ id, name }) => {
  const theme = FOUNDER_THEMES[id] || FOUNDER_THEMES.praveen;

  return (
    <div
      className="relative w-20 h-20 rounded-2xl border overflow-hidden shrink-0 flex items-center justify-center"
      style={{
        borderColor: `${theme.ringColor}66`,
        background: `${theme.glowBg}, #070C14`,
      }}
      aria-label={`${name} avatar`}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={theme.ringColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#05080F" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={`suit-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
        </defs>

        <rect width="120" height="120" fill={`url(#bg-${id})`} />
        {/* Orbital geometric halo */}
        <circle
          cx="60"
          cy="54"
          r="42"
          fill="none"
          stroke={theme.ringColor}
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 4"
        />

        {/* Tailored Suit / Blazer */}
        <path
          d="M22 120 C24 94 38 86 60 86 C82 86 96 94 98 120 Z"
          fill={`url(#suit-${id})`}
          stroke={theme.ringColor}
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        {/* Crisp shirt / lapel collar */}
        <path d="M47 86 L60 105 L73 86 Z" fill="#E2E8F0" fillOpacity="0.92" />
        <path d="M57 90 L60 106 L63 90 Z" fill={theme.ringColor} />

        {/* Neck & Face */}
        <rect x="52" y="68" width="16" height="20" rx="6" fill="#C68B63" />
        <ellipse cx="60" cy="52" rx="18" ry="21" fill="#D59B72" />

        {/* Differentiated Hair & Eyewear per Director */}
        {id === 'praveen' && (
          <>
            <path d="M42 46 C42 27 78 27 78 46 C75 37 45 37 42 46 Z" fill="#1E293B" />
            <rect x="46" y="47" width="11" height="7" rx="2" fill="none" stroke={theme.ringColor} strokeWidth="1.6" />
            <rect x="63" y="47" width="11" height="7" rx="2" fill="none" stroke={theme.ringColor} strokeWidth="1.6" />
            <line x1="57" y1="50" x2="63" y2="50" stroke={theme.ringColor} strokeWidth="1.6" />
          </>
        )}

        {id === 'sarath' && (
          <>
            <path d="M41 47 C40 24 81 24 79 47 C74 34 48 35 41 47 Z" fill="#0F172A" />
            <path d="M45 50 H75" stroke="#06B6D4" strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
            <circle cx="53" cy="50" r="1.8" fill="#0F172A" />
            <circle cx="67" cy="50" r="1.8" fill="#0F172A" />
          </>
        )}

        {id === 'vaidehi' && (
          <>
            <path d="M36 58 C36 25 84 25 84 58 C84 72 79 80 75 82 C77 65 76 42 60 39 C44 42 43 65 45 82 C41 80 36 72 36 58 Z" fill="#18181B" />
            <circle cx="60" cy="43" r="1.6" fill="#FB7185" />
          </>
        )}

        {id === 'mukesh' && (
          <>
            <path d="M42 44 C43 26 77 26 78 44 C70 36 50 36 42 44 Z" fill="#1C1917" />
            <path d="M46 61 Q60 72 74 61" fill="none" stroke="#292524" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}

        {id === 'pavithra' && (
          <>
            <path d="M37 56 C37 25 83 25 83 56 C83 68 78 76 74 78 C75 62 75 40 60 38 C45 40 45 62 46 78 C42 76 37 68 37 56 Z" fill="#1E1B4B" />
            <rect x="46" y="47" width="11" height="7" rx="3" fill="none" stroke="#A855F7" strokeWidth="1.5" />
            <rect x="63" y="47" width="11" height="7" rx="3" fill="none" stroke="#A855F7" strokeWidth="1.5" />
            <line x1="57" y1="50" x2="63" y2="50" stroke="#A855F7" strokeWidth="1.5" />
          </>
        )}

        {/* Calm Executive Expression */}
        <path d="M54 62 Q60 66 66 62" fill="none" stroke="#7C4A2D" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const AgentCharacterAvatar: React.FC<{ agentName: string }> = ({ agentName }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (agentName === 'Captain Stellar' && !imgFailed) {
    return (
      <img
        src={MEDIA_ASSETS.captainStellarImg}
        alt="Captain Stellar autonomous agent character portrait"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-16 h-16 rounded-xl object-cover border border-emerald-400/50 shrink-0"
      />
    );
  }

  if (agentName === 'CyberCop' && !imgFailed) {
    return (
      <img
        src={MEDIA_ASSETS.cybercopImg}
        alt="CyberCop cybersecurity sentinel agent character portrait"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-16 h-16 rounded-xl object-cover border border-cyan-400/50 shrink-0"
      />
    );
  }

  // Distinct Stylized Futuristic Character SVG Portraits for Remaining Agents
  const palette = agentName.includes('Code')
    ? { ring: '#06B6D4', bg: '#081924', visor: '#38BDF8', code: 'DEV' }
    : agentName.includes('Research')
      ? { ring: '#A855F7', bg: '#150D24', visor: '#C084FC', code: 'LAB' }
      : agentName.includes('Sales')
        ? { ring: '#F59E0B', bg: '#1E1508', visor: '#FBBF24', code: 'CRM' }
        : { ring: '#10B981', bg: '#0A1E18', visor: '#34D399', code: 'OPS' };

  return (
    <div
      className="w-16 h-16 rounded-xl border overflow-hidden shrink-0 flex items-center justify-center"
      style={{ borderColor: `${palette.ring}70`, backgroundColor: palette.bg }}
      aria-label={`${agentName} character avatar`}
    >
      <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden="true">
        <rect width="80" height="80" fill={palette.bg} />
        <path d="M18 78 C20 60 30 55 40 55 C50 55 60 60 62 78 Z" fill="#1E293B" stroke={palette.ring} strokeOpacity="0.6" />
        <rect x="24" y="18" width="32" height="34" rx="11" fill="#0F172A" stroke={palette.ring} strokeWidth="1.8" />
        <rect x="28" y="29" width="24" height="10" rx="4" fill={palette.visor} fillOpacity="0.22" stroke={palette.visor} strokeWidth="1.4" />
        <circle cx="35" cy="34" r="2.2" fill={palette.visor} />
        <circle cx="45" cy="34" r="2.2" fill={palette.visor} />
        <line x1="40" y1="10" x2="40" y2="18" stroke={palette.ring} strokeWidth="2" />
        <circle cx="40" cy="9" r="2.5" fill={palette.visor} />
      </svg>
    </div>
  );
};
