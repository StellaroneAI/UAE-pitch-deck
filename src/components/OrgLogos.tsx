import React from 'react';

export type OrgLogoKey =
  | 'dpiit'
  | 'iihmr'
  | 'iitm-htic'
  | 'yc'
  | 'aws'
  | 'nvidia'
  | 'zoho'
  | 'ima'
  | 'dha'
  | 'doh'
  | 'mohap'
  | 'tn-forest';

interface OrgLogoProps {
  org: OrgLogoKey;
  compact?: boolean;
}

const ORG_META: Record<
  OrgLogoKey,
  { name: string; sub: string; bg: string; accent: string }
> = {
  dpiit: {
    name: 'Startup India · DPIIT',
    sub: 'Govt of India Recognized',
    bg: '#10221A',
    accent: '#F59E0B',
  },
  iihmr: {
    name: 'IIHMR Incubation',
    sub: 'Top 300+ Healthcare Cohort',
    bg: '#0E1F2A',
    accent: '#38BDF8',
  },
  'iitm-htic': {
    name: 'IIT Madras · HTIC',
    sub: 'MedTech Incubator & Labs',
    bg: '#1E1418',
    accent: '#F97316',
  },
  yc: {
    name: 'Y Combinator',
    sub: 'Shortlisted Applicant',
    bg: '#24140A',
    accent: '#FB923C',
  },
  aws: {
    name: 'AWS Activate',
    sub: '$5,000 Cloud Credits',
    bg: '#151B26',
    accent: '#F59E0B',
  },
  nvidia: {
    name: 'NVIDIA',
    sub: 'GPU Compute Credits',
    bg: '#101F14',
    accent: '#84CC16',
  },
  zoho: {
    name: 'Zoho',
    sub: 'Startup Credits & Suite',
    bg: '#141926',
    accent: '#38BDF8',
  },
  ima: {
    name: 'IMA Compliance',
    sub: 'Indian Medical Association',
    bg: '#101F1B',
    accent: '#10B981',
  },
  dha: {
    name: 'Dubai Health Authority',
    sub: 'eClaimLink & NABIDH',
    bg: '#0E2019',
    accent: '#10B981',
  },
  doh: {
    name: 'DoH Abu Dhabi',
    sub: 'ADHICS V2 & NESA',
    bg: '#0E1B28',
    accent: '#06B6D4',
  },
  mohap: {
    name: 'MoHAP UAE',
    sub: 'UAE AI 2031 Health Strategy',
    bg: '#1D1810',
    accent: '#F59E0B',
  },
  'tn-forest': {
    name: 'TN Forest Dept.',
    sub: 'Vandalur T37 Operation',
    bg: '#1B180E',
    accent: '#F59E0B',
  },
};

function renderEmblemSvg(org: OrgLogoKey) {
  switch (org) {
    case 'dpiit':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0B1320" stroke="#334155" />
          <rect x="6" y="8" width="24" height="4" rx="1.5" fill="#FB923C" />
          <rect x="6" y="16" width="24" height="4" rx="1.5" fill="#E2E8F0" />
          <rect x="6" y="24" width="24" height="4" rx="1.5" fill="#22C55E" />
          <circle cx="18" cy="18" r="3.2" fill="none" stroke="#38BDF8" strokeWidth="1.5" />
        </svg>
      );
    case 'iihmr':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0B1A26" stroke="#0284C7" strokeOpacity="0.5" />
          <path d="M18 6 L28 11 V19 C28 24.5 23.5 28.5 18 30 C12.5 28.5 8 24.5 8 19 V11 Z" fill="#0F293A" stroke="#38BDF8" strokeWidth="1.5" />
          <path d="M15 17 H21 M18 14 V20" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'iitm-htic':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1B1012" stroke="#F97316" strokeOpacity="0.55" />
          <circle cx="18" cy="18" r="9.5" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeDasharray="3 2" />
          <path d="M14.5 18 H21.5 M18 14.5 V21.5" stroke="#FB923C" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'yc':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#F26522" />
          <path d="M11 10 L18 20 L25 10 M18 20 V27" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#131922" stroke="#475569" strokeOpacity="0.6" />
          <text x="18" y="18" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
            AWS
          </text>
          <path d="M9 23 Q18 28 27 22" fill="none" stroke="#FF9900" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M25 20.8 L27.8 22.1 L26 24.5" fill="none" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'nvidia':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F1C10" stroke="#76B900" strokeOpacity="0.55" />
          <path d="M8 18 C11 12 22 10 27 16 C22 22 14 23 11 18 C14 15 20 15 22 17" fill="none" stroke="#76B900" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="19" cy="17.5" r="1.8" fill="#A3E635" />
        </svg>
      );
    case 'zoho':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0F1522" stroke="#475569" strokeOpacity="0.6" />
          <rect x="6.5" y="11" width="5.5" height="14" rx="1.5" fill="#EF4444" transform="rotate(-8 9 18)" />
          <rect x="12.5" y="11" width="5.5" height="14" rx="1.5" fill="#22C55E" transform="rotate(6 15 18)" />
          <rect x="18.5" y="11" width="5.5" height="14" rx="1.5" fill="#3B82F6" transform="rotate(-6 21 18)" />
          <rect x="24" y="11" width="5.5" height="14" rx="1.5" fill="#FACC15" transform="rotate(8 26 18)" />
        </svg>
      );
    case 'ima':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0B1F19" stroke="#10B981" strokeOpacity="0.55" />
          <line x1="18" y1="8" x2="18" y2="28" stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 13 C23 14 13 19 22 21 C14 23 17 26 18 27" fill="none" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'dha':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0A1E17" stroke="#10B981" strokeOpacity="0.6" />
          <circle cx="18" cy="18" r="9" fill="none" stroke="#10B981" strokeWidth="2" />
          <path d="M14 18 H22 M18 14 V22" stroke="#34D399" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'doh':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#0A1826" stroke="#06B6D4" strokeOpacity="0.6" />
          <path d="M18 7 L27 11.5 V18.5 C27 24 22.5 27.5 18 29 C13.5 27.5 9 24 9 18.5 V11.5 Z" fill="#0F273B" stroke="#22D3EE" strokeWidth="1.6" />
          <circle cx="18" cy="18" r="3" fill="#22D3EE" />
        </svg>
      );
    case 'mohap':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#1C160C" stroke="#F59E0B" strokeOpacity="0.55" />
          <path d="M10 24 L18 9 L26 24 Z" fill="none" stroke="#FBBF24" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="18" cy="19" r="2.2" fill="#10B981" />
        </svg>
      );
    case 'tn-forest':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" aria-hidden="true">
          <rect width="36" height="36" rx="8" fill="#19160B" stroke="#F59E0B" strokeOpacity="0.55" />
          <path d="M18 8 L25 22 H11 Z" fill="none" stroke="#34D399" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="18" y1="22" x2="18" y2="28" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export const OrgLogoTile: React.FC<OrgLogoProps> = ({ org, compact = false }) => {
  const meta = ORG_META[org];
  return (
    <div
      className={`flex items-center gap-2.5 rounded-lg border border-white/10 ${
        compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
      }`}
      style={{ backgroundColor: meta.bg }}
    >
      {renderEmblemSvg(org)}
      <div className="min-w-0">
        <div className="text-xs font-semibold text-white truncate">{meta.name}</div>
        {!compact && <div className="text-[10px] text-slate-400 truncate">{meta.sub}</div>}
      </div>
    </div>
  );
};
