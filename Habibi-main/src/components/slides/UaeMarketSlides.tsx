import { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  Globe,
  Lock,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import {
  COMPETITOR_MATRIX,
  DATA_SOURCES,
  UAE_RCM_MARKET_SERIES,
} from '../../data/pitchData';
import { MEDIA_ASSETS } from '../MediaAssets';
import { OrgLogoTile } from '../OrgLogos';

interface UaeMarketSlidesProps {
  chapterId: 'uae-market' | 'rcm-cyber';
}

export default function UaeMarketSlides({ chapterId }: UaeMarketSlidesProps) {
  // Interactive UAE RCM ROI Calculator state
  const [monthlyClaims, setMonthlyClaims] = useState<number>(6500);
  const [avgClaimAed, setAvgClaimAed] = useState<number>(420);
  const [denialRatePct, setDenialRatePct] = useState<number>(14);
  const [codingFtes, setCodingFtes] = useState<number>(10);
  const [simTab, setSimTab] = useState<'simulator' | 'methodology' | 'sources'>('simulator');

  // Transparent Step-by-Step Basis Calculations
  const annualBilledAed = monthlyClaims * 12 * avgClaimAed;
  const currentAnnualDeniedAed = Math.round(annualBilledAed * (denialRatePct / 100));
  const denialRecoveryAssumption = 0.45; // 45% avoidable denial recovery via pre-submission eClaimLink scrubbing + appeal drafting
  const fteAutomationAssumption = 0.4; // 40% effort automated from StellarOne PDF 20-FTE RAAVAN benchmark
  const fteCostPerYearAed = 108000; // AED 9,000/mo fully loaded Dubai certified coder/biller
  const annualRcmInvestmentAed = 90000; // AED 7,500/mo RAAVAN + OneCode UAE Core Tier

  const denialRecoveryAed = Math.round(currentAnnualDeniedAed * denialRecoveryAssumption);
  const fteSavingsAed = Math.round(codingFtes * fteCostPerYearAed * fteAutomationAssumption);
  const totalAnnualBenefitAed = denialRecoveryAed + fteSavingsAed;
  const netGainYear1Aed = totalAnnualBenefitAed - annualRcmInvestmentAed;
  const roiPct = Math.round((netGainYear1Aed / annualRcmInvestmentAed) * 100);
  const paybackMonths = Math.max(
    1.0,
    Number(((annualRcmInvestmentAed / totalAnnualBenefitAed) * 12).toFixed(1)),
  );

  if (chapterId === 'uae-market') {
    const maxUaeVal = 920;

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={MEDIA_ASSETS.dubaiBridgeImg}
              alt="3D metallic Dubai UAE healthcare expansion emblem"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-xl object-cover border border-amber-400/40 shrink-0"
            />
            <div>
              <div className="text-xs text-slate-400">
                UAE Healthcare RCM Outsourcing · Market Proof &amp; Transparent ROI Model
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
                UAE RCM Market Trajectory, TAM / SAM / SOM &amp; Clinic ROI Basis
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <OrgLogoTile org="dha" compact />
            <OrgLogoTile org="doh" compact />
          </div>
        </div>

        {/* TAM / SAM / SOM 3-Column Metric Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-4">
            <div className="text-xs text-slate-400">TAM · Middle East Healthcare RCM</div>
            <div className="mt-1.5 text-2xl font-mono font-semibold text-white tabular-nums">
              $8.32B → $21.68B
            </div>
            <div className="mt-1 text-xs text-slate-400">
              2024 ($8.32B) to 2033 ($21.68B, Grand View Research, &gt;11% CAGR)
            </div>
          </div>

          <div className="rounded-xl border border-cyan-500/25 bg-[#0D1520]/90 p-4">
            <div className="text-xs text-cyan-300">SAM · UAE RCM Software &amp; Outsourcing</div>
            <div className="mt-1.5 text-2xl font-mono font-semibold text-cyan-300 tabular-nums">
              $528M → $880M+
            </div>
            <div className="mt-1 text-xs text-slate-400">
              2026–2030 addressable UAE claims, coding &amp; denial automation across Dubai/Abu Dhabi
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-[#0D1520]/90 p-4">
            <div className="text-xs text-emerald-300">SOM · 36-Month Serviceable Wedge</div>
            <div className="mt-1.5 text-2xl font-mono font-semibold text-emerald-400 tabular-nums">
              $4.5M – $12M ARR
            </div>
            <div className="mt-1 text-xs text-slate-400">
              80+ UAE private clinics, medical centres &amp; RCM BPOs via RAAVAN + OneCode
            </div>
          </div>
        </div>

        {/* Historical & Projected Chart + Live ROI Simulator with Methodology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Market Chart + Verifiable Citations */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#0D1520]/92 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-sm font-semibold text-white flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  UAE Healthcare RCM Market (USD M)
                </div>
                <div className="text-xs text-slate-400">
                  Historical (21–24) · Baseline (25–26) · Projected (27–30)
                </div>
              </div>
              <span className="text-xs font-mono text-cyan-300">11.4% CAGR</span>
            </div>

            <div className="grid grid-cols-10 gap-1.5 items-end h-40 pt-4 border-b border-white/10 pb-2">
              {UAE_RCM_MARKET_SERIES.map((pt) => {
                const hPct = Math.round((pt.uaeRcmUsdM / maxUaeVal) * 100);
                const isProjected = pt.phase === 'Projected';
                const isCurrent = pt.phase === 'Current';
                return (
                  <div key={pt.year} className="flex flex-col items-center justify-end h-full gap-1">
                    <span className="text-[10px] font-mono text-slate-300 tabular-nums">
                      ${pt.uaeRcmUsdM}
                    </span>
                    <div
                      className={`w-full rounded-t transition-all ${
                        isCurrent
                          ? 'bg-emerald-400'
                          : isProjected
                            ? 'bg-cyan-400/80'
                            : 'bg-slate-600/85'
                      }`}
                      style={{ height: `${hPct}%` }}
                    />
                    <span className="text-[10px] font-mono text-slate-400">{pt.year.slice(2)}</span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-lg bg-[#06090F]/80 border border-white/8 p-3 text-xs text-slate-300 space-y-1.5">
              <div className="font-semibold text-white">Target Audience &amp; Structural Drivers</div>
              <div>
                • Polyclinics, dental/derma/IVF chains &amp; hospital groups facing 12%–18% initial eClaimLink denial rates.
              </div>
              <div>
                • Acute certified ICD-10-AM coder shortage + strict DHA NABIDH &amp; DoH Shafafiya mandates.
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-[11px]">
              <a
                href={DATA_SOURCES[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
              >
                Grand View Research ($8.32B)
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-600">·</span>
              <a
                href={DATA_SOURCES[4].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
              >
                DHA eClaimLink
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-slate-600">·</span>
              <a
                href={DATA_SOURCES[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
              >
                IMARC Group
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right: 1. Live Dubai Clinic ROI Simulator + Detailed Basis/Formulas */}
          <div className="lg:col-span-7 rounded-xl border border-emerald-500/25 bg-[#0D1520]/92 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="text-sm font-semibold text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-400" />
                1. Live Dubai Clinic ROI Simulator (RAAVAN + OneCode)
              </div>

              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#06090F] border border-white/10">
                <button
                  type="button"
                  onClick={() => setSimTab('simulator')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    simTab === 'simulator'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Live Sliders
                </button>
                <button
                  type="button"
                  onClick={() => setSimTab('methodology')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    simTab === 'methodology'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Basis &amp; Formulas
                </button>
                <button
                  type="button"
                  onClick={() => setSimTab('sources')}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    simTab === 'sources'
                      ? 'bg-emerald-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Proof &amp; Links
                </button>
              </div>
            </div>

            {simTab === 'simulator' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Monthly Claims Volume</span>
                      <span className="font-mono text-white tabular-nums">
                        {monthlyClaims.toLocaleString()}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1500}
                      max={25000}
                      step={500}
                      value={monthlyClaims}
                      onChange={(e) => setMonthlyClaims(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </label>

                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Avg Claim Value (AED)</span>
                      <span className="font-mono text-white tabular-nums">AED {avgClaimAed}</span>
                    </div>
                    <input
                      type="range"
                      min={200}
                      max={1200}
                      step={20}
                      value={avgClaimAed}
                      onChange={(e) => setAvgClaimAed(Number(e.target.value))}
                      className="w-full accent-emerald-400"
                    />
                  </label>

                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Baseline Denial Rate</span>
                      <span className="font-mono text-white tabular-nums">{denialRatePct}%</span>
                    </div>
                    <input
                      type="range"
                      min={6}
                      max={24}
                      step={1}
                      value={denialRatePct}
                      onChange={(e) => setDenialRatePct(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </label>

                  <label className="space-y-1">
                    <div className="flex justify-between text-slate-300">
                      <span>Coding &amp; Billing FTEs</span>
                      <span className="font-mono text-white tabular-nums">{codingFtes} FTE</span>
                    </div>
                    <input
                      type="range"
                      min={3}
                      max={40}
                      step={1}
                      value={codingFtes}
                      onChange={(e) => setCodingFtes(Number(e.target.value))}
                      className="w-full accent-cyan-400"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-[#06090F] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Year-1 Client ROI</div>
                    <div className="mt-1 text-xl font-mono font-semibold text-emerald-400 tabular-nums">
                      {roiPct.toLocaleString()}%
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#06090F] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Payback Period</div>
                    <div className="mt-1 text-xl font-mono font-semibold text-cyan-300 tabular-nums">
                      {paybackMonths} mo
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#06090F] border border-white/10 p-3">
                    <div className="text-[11px] text-slate-400">Annual Net Gain</div>
                    <div className="mt-1 text-lg font-mono font-semibold text-white tabular-nums">
                      AED {Math.round(netGainYear1Aed / 1000).toLocaleString()}K
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F]/90 border border-white/10 p-3 text-xs space-y-1.5 font-mono">
                  <div className="flex justify-between text-slate-300">
                    <span>
                      1. Denial Recovery (45% × AED {(currentAnnualDeniedAed / 1000000).toFixed(2)}M denied):
                    </span>
                    <span className="text-emerald-300">+AED {denialRecoveryAed.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>2. FTE Savings (40% × {codingFtes} FTE × AED 108K):</span>
                    <span className="text-emerald-300">+AED {fteSavingsAed.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-300 border-t border-white/10 pt-1">
                    <span>3. Less RAAVAN + OneCode Annual Fee:</span>
                    <span className="text-amber-300">−AED {annualRcmInvestmentAed.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )}

            {simTab === 'methodology' && (
              <div className="space-y-3 text-xs text-slate-300 max-h-[310px] overflow-y-auto deck-scroll pr-1">
                <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 space-y-1">
                  <div className="font-semibold text-white">A. Verified Inputs &amp; UAE Cost Baselines</div>
                  <div>
                    • <strong className="text-slate-100">Monthly Claims &amp; Ticket:</strong> Outpatient Dubai polyclinics process 4,000–10,000 claims/month averaging AED 350–550 per claim.
                  </div>
                  <div>
                    • <strong className="text-slate-100">Dubai Coder Payroll Baseline:</strong> AED 108,000/yr (AED 9,000/mo fully loaded certified ICD-10-AM coder/biller cost).
                  </div>
                  <div>
                    • <strong className="text-slate-100">Annual Subscription Fee:</strong> AED 90,000/yr (AED 7,500/mo RAAVAN + OneCode core clinic package).
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 space-y-1">
                  <div className="font-semibold text-white">B. Basis of Projection Assumptions</div>
                  <div>
                    • <strong className="text-cyan-300">40% FTE Effort Automated:</strong> Anchored directly to StellarOne&apos;s Product Catalogue RAAVAN 20-FTE model ($240K saved on $600K baseline payroll).
                  </div>
                  <div>
                    • <strong className="text-cyan-300">45% Avoidable Denial Recovery:</strong> Pre-submission DHA eClaimLink schema validation + OneCode clean-claim feed + automated appeal drafting recover 40%–50% of preventable payer rejections.
                  </div>
                </div>

                <div className="rounded-lg bg-[#06090F]/85 border border-white/10 p-3 space-y-1 font-mono text-[11px]">
                  <div className="font-sans font-semibold text-white text-xs">
                    C. Exact Formulas (Live Plugged Values)
                  </div>
                  <div>
                    Annual_Billed = {monthlyClaims.toLocaleString()} × 12 × AED {avgClaimAed} = AED{' '}
                    {annualBilledAed.toLocaleString()}
                  </div>
                  <div>
                    Denial_Recovery = AED {currentAnnualDeniedAed.toLocaleString()} × 0.45 = AED{' '}
                    {denialRecoveryAed.toLocaleString()}
                  </div>
                  <div>
                    FTE_Saved = {codingFtes} × AED 108,000 × 0.40 = AED{' '}
                    {fteSavingsAed.toLocaleString()}
                  </div>
                  <div>
                    Net_Gain = ({denialRecoveryAed.toLocaleString()} + {fteSavingsAed.toLocaleString()}) − 90,000 = AED{' '}
                    {netGainYear1Aed.toLocaleString()}
                  </div>
                  <div>
                    ROI% = ({netGainYear1Aed.toLocaleString()} ÷ 90,000) × 100 = {roiPct}%
                  </div>
                  <div>
                    Payback = (90,000 ÷ {totalAnnualBenefitAed.toLocaleString()}) × 12 = {paybackMonths} mo
                  </div>
                </div>
              </div>
            )}

            {simTab === 'sources' && (
              <div className="space-y-2.5 text-xs max-h-[310px] overflow-y-auto deck-scroll pr-1">
                <div className="text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  External Market Research &amp; Regulatory Proof Links
                </div>
                {DATA_SOURCES.map((src) => (
                  <a
                    key={src.id}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg bg-[#06090F]/85 border border-white/10 p-3 hover:border-emerald-400/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 text-slate-200">
                      <span>{src.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-300 shrink-0 mt-0.5" />
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500 truncate">{src.url}</div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Chapter 07: UAE RCM & Cybersecurity Services Powered by Agentic AI (Verified Sources Only)
  const agenticDrivers = [
    {
      title: 'MoHAP 50% Agentic AI Policy Target',
      detail:
        'UAE Ministry of Health & Prevention (MoHAP) smart health policies aligned with UAE AI Strategy 2031 target embedding Agentic AI across at least 50% of targeted clinical & operational workflows.',
      sourceLabel: 'HealthTech Asia · UAE AI 2031',
      url: DATA_SOURCES[2].url,
    },
    {
      title: 'ADHICS V2 & NESA Cyber Mandate',
      detail:
        'DoH Abu Dhabi’s ADHICS V2 (effective Aug 2024) + NESA guidelines enforce strict zero-trust PHI controls, continuous posture audits & Responsible AI Human-in-the-Loop oversight for RCM vendors.',
      sourceLabel: 'Abu Dhabi DoH · ADHICS V2',
      url: DATA_SOURCES[3].url,
    },
    {
      title: 'Autonomous eClaimLink & NABIDH Loops',
      detail:
        'UAE providers are shifting past passive RPA to goal-directed multi-agent RCM systems (RAAVAN + OneCode) plus automated cyber auditing (CyberCop) to eliminate coding denials and PHI exposure simultaneously.',
      sourceLabel: 'DHA eClaimLink Portal',
      url: DATA_SOURCES[4].url,
    },
  ];

  const gtmPhases = [
    {
      phase: 'Phase 1 · Months 1–3',
      title: 'Free Zone Base + Dual RCM & Cyber Wedge',
      points: [
        'Deploy RAAVAN + OneCode (V1 Ready) on UAE-resident VPCs hardened to ADHICS V2 & PDPL',
        'Expand delivery with our newly signed group of clinics & medical centres',
      ],
    },
    {
      phase: 'Phase 2 · Months 4–8',
      title: 'RCM BPO Partnerships & Cyber Retainers',
      points: [
        'Bundle CyberCop continuous cloud/IAM posture audits with eClaimLink claim scrubbing',
        'Cross-sell Agentix One front-desk & Zoho automation across clinic chains',
      ],
    },
    {
      phase: 'Phase 3 · Months 9–18',
      title: 'Abu Dhabi Shafafiya & Enterprise Hospital Scale',
      points: [
        'Activate DoH Shafafiya / Malaffi & MOHAP Riayati adapters across multi-emirate groups',
        'Scale high-margin recurring SaaS + cybersecurity compliance retainers across GCC',
      ],
    },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={MEDIA_ASSETS.cyberMetallicImg}
            alt="3D metallic healthcare cybersecurity shield emblem"
            referrerPolicy="no-referrer"
            className="w-14 h-14 rounded-xl object-cover border border-cyan-400/45 shrink-0"
          />
          <div>
            <div className="text-xs text-slate-400">
              UAE Healthcare RCM &amp; Cybersecurity Services · Verified Industry Surge
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
              Why Agentic AI Is Surging Across UAE RCM &amp; Healthcare Cybersecurity
            </h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OrgLogoTile org="mohap" compact />
          <OrgLogoTile org="doh" compact />
          <OrgLogoTile org="dha" compact />
        </div>
      </div>

      {/* Verified Agentic AI Surge Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agenticDrivers.map((drv) => (
          <div
            key={drv.title}
            className="rounded-xl border border-cyan-500/25 bg-[#0D1520]/92 p-4 space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">{drv.title}</h3>
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{drv.detail}</p>
            </div>
            <a
              href={drv.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-300 hover:underline pt-2 border-t border-white/8"
            >
              Source: {drv.sourceLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>

      {/* 3-Phase GTM + Competitor Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            UAE GTM Execution Plan
          </div>
          {gtmPhases.map((item) => (
            <div
              key={item.phase}
              className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-3.5 space-y-1.5"
            >
              <div className="text-[11px] font-mono text-cyan-300">{item.phase}</div>
              <div className="text-xs font-semibold text-white">{item.title}</div>
              {item.points.map((pt) => (
                <div key={pt} className="flex items-start gap-2 text-[11px] text-slate-300">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-xl border border-white/10 bg-[#0D1520]/92 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
            <span className="text-sm font-semibold text-white">Competitive Landscape Matrix</span>
            <span className="text-xs text-slate-400">RCM + Cyber Differentiation</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#06090F]/80 text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2.5 px-3 font-medium">Capability</th>
                  <th className="py-2.5 px-3 font-semibold text-emerald-300">StellarOne Stack</th>
                  <th className="py-2.5 px-3 font-medium">Legacy BPOs</th>
                  <th className="py-2.5 px-3 font-medium">ERP Add-ons</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-slate-300">
                {COMPETITOR_MATRIX.map((row) => (
                  <tr key={row.capability}>
                    <td className="py-2.5 px-3 font-medium text-white">{row.capability}</td>
                    <td className="py-2.5 px-3 text-emerald-300 font-medium">{row.stellarOne}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.legacyBpo}</td>
                    <td className="py-2.5 px-3 text-slate-400">{row.erpAddons}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
