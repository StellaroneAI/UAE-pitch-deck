import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Bot,
  Building2,
  ExternalLink,
  FileText,
  Globe2,
  Layers,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import {
  CORE_HUMAN_TEAM,
  FOUNDERS_DATA,
  INSTITUTIONAL_BACKING,
  PORTFOLIO_CATALOGUE_PDF_URL,
  PRODUCTS_DATA,
  ProductItem,
  SUPERINTELLIGENT_AGENTS,
  TRACTION_SNAPSHOT,
  formatInrLakhs,
} from '../../data/pitchData';
import {
  AgentCharacterAvatar,
  FOUNDER_THEMES,
  FounderAvatarPortrait,
} from '../AvatarArt';
import { MEDIA_ASSETS, getProductBackdropMedia } from '../MediaAssets';
import { OrgLogoTile } from '../OrgLogos';

interface OverviewSlidesProps {
  chapterId: 'opening' | 'founders' | 'team' | 'focus' | 'products';
  askAmountInrLakhs: number;
  onJumpChapter: (id: 'uae-market' | 'fund-ask' | 'rcm-cyber') => void;
}

export default function OverviewSlides({
  chapterId,
  askAmountInrLakhs,
  onJumpChapter,
}: OverviewSlidesProps) {
  const [layerFilter, setLayerFilter] = useState<string>('All');
  const [selectedProductId, setSelectedProductId] = useState<string>('raavan');

  const filteredProducts =
    layerFilter === 'All'
      ? PRODUCTS_DATA
      : PRODUCTS_DATA.filter((p) => p.layer === layerFilter);

  const activeProduct: ProductItem =
    filteredProducts.find((p) => p.id === selectedProductId) ||
    filteredProducts[0] ||
    PRODUCTS_DATA[0];

  if (chapterId === 'opening') {
    const t = TRACTION_SNAPSHOT;
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span>StellarOne Health Technologies Private Limited</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">CIN U62099TN2025PTC180074</span>
          <span aria-hidden="true">·</span>
          <span>Chennai &amp; Bengaluru</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-cyan-300">connect@stellaragents.in</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              Agentic AI for UAE Healthcare RCM &amp; Cyber-Resilient Operations
            </h1>

            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              StellarOne Health Technologies builds an interconnected ecosystem of autonomous Revenue Cycle Management (RCM) agents, medical coding automation, healthcare cybersecurity, neuro-cognitive wellness apps, and merchant AI—now scaling into Dubai&apos;s mandatory eClaimLink and NABIDH healthcare economy.
            </p>

            {/* Updated Traction Snapshot */}
            <div className="rounded-xl border border-emerald-500/30 bg-[#0D1520]/92 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-emerald-300">
                  Verified Traction Snapshot · Commercial &amp; Field Execution
                </span>
                <span className="text-xs font-mono text-cyan-300">
                  agentix.one: {t.agentixMetrics.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                <div className="rounded-lg bg-[#06090F] border border-white/10 p-2.5">
                  <div className="text-xl font-mono font-semibold text-emerald-400 tabular-nums">
                    {t.agentixMetrics.liveClients}
                  </div>
                  <div className="text-[11px] text-slate-400">Live Clients</div>
                </div>
                <div className="rounded-lg bg-[#06090F] border border-white/10 p-2.5">
                  <div className="text-xl font-mono font-semibold text-cyan-300 tabular-nums">
                    {t.agentixMetrics.inPipeline}
                  </div>
                  <div className="text-[11px] text-slate-400">In Pipeline</div>
                </div>
                <div className="rounded-lg bg-[#06090F] border border-white/10 p-2.5">
                  <div className="text-xl font-mono font-semibold text-white tabular-nums">
                    {t.agentixMetrics.shortlisted}
                  </div>
                  <div className="text-[11px] text-slate-400">Shortlisted</div>
                </div>
                <div className="rounded-lg bg-[#06090F] border border-white/10 p-2.5">
                  <div className="text-xl font-mono font-semibold text-white tabular-nums">
                    {t.agentixMetrics.qualified}
                  </div>
                  <div className="text-[11px] text-slate-400">Qualified</div>
                </div>
              </div>

              <div className="text-xs text-slate-200 leading-relaxed pt-1 border-t border-white/10">
                <strong className="text-emerald-300">Healthcare Expansion Win: </strong>
                {t.clinicExpansionWin}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onJumpChapter('uae-market')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                UAE RCM Simulator &amp; Market
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onJumpChapter('fund-ask')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 bg-[#0D1520] text-slate-100 font-medium text-sm hover:border-emerald-400/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {formatInrLakhs(askAmountInrLakhs)} UAE Expansion Ask
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {/* 3D Metallic Subject Logos Strip */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-emerald-500/25 bg-[#0A101B] p-2.5 flex flex-col items-center text-center gap-1.5">
                <img
                  src={MEDIA_ASSETS.rcmMetallicImg}
                  alt="3D metallic healthcare RCM AI neural emblem"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-white/10"
                />
                <span className="text-[11px] font-medium text-emerald-300">RCM AI Core</span>
              </div>
              <div className="rounded-xl border border-cyan-500/25 bg-[#0A101B] p-2.5 flex flex-col items-center text-center gap-1.5">
                <img
                  src={MEDIA_ASSETS.cyberMetallicImg}
                  alt="3D metallic healthcare cybersecurity shield emblem"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-white/10"
                />
                <span className="text-[11px] font-medium text-cyan-300">Cyber Shield</span>
              </div>
              <div className="rounded-xl border border-amber-500/25 bg-[#0A101B] p-2.5 flex flex-col items-center text-center gap-1.5">
                <img
                  src={MEDIA_ASSETS.dubaiBridgeImg}
                  alt="3D metallic Dubai healthcare expansion skyline emblem"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-lg object-cover border border-white/10"
                />
                <span className="text-[11px] font-medium text-amber-300">Dubai Bridge</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-4">
                <div className="text-xs text-slate-400">UAE RCM Seed Ask</div>
                <div className="mt-1.5 text-2xl font-mono font-semibold text-cyan-400 tabular-nums">
                  {formatInrLakhs(askAmountInrLakhs)}
                </div>
                <div className="mt-0.5 text-xs text-slate-400">~AED {Math.round(askAmountInrLakhs * 4.38)}K · ~USD {Math.round(askAmountInrLakhs * 1.19)}K</div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-4">
                <div className="text-xs text-slate-400">RAAVAN Y1 ROI</div>
                <div className="mt-1.5 text-2xl font-mono font-semibold text-emerald-400 tabular-nums">
                  117%
                </div>
                <div className="mt-0.5 text-xs text-slate-400">5.5-mo payback · 20-FTE</div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-4">
                <div className="text-xs text-slate-400">Middle East RCM</div>
                <div className="mt-1.5 text-2xl font-mono font-semibold text-white tabular-nums">
                  $8.32B
                </div>
                <div className="mt-0.5 text-xs text-slate-400">2024 → $21.68B by 2033</div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-4">
                <div className="text-xs text-slate-400">OneCode Status</div>
                <div className="mt-1.5 text-lg font-mono font-semibold text-cyan-300">
                  V1 Ready
                </div>
                <div className="mt-0.5 text-xs text-slate-400">Ready to deploy with RAAVAN</div>
              </div>
            </div>

            {/* T37 Emergency Command Centre Case Study with TN Forest Dept Emblem */}
            <div className="rounded-xl border border-amber-500/30 bg-[#0D1520]/92 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5" />
                  Recent Execution Proof · Dec 2026
                </span>
                <OrgLogoTile org="tn-forest" compact />
              </div>
              <div className="text-xs font-semibold text-white">{t.t37ProjectTitle}</div>
              <p className="text-xs text-slate-300 leading-relaxed">{t.t37ProjectSummary}</p>
            </div>
          </div>
        </div>

        {/* High-Visibility Institutional Recognition, Incubation, Org Logos & $150,000 Credit Grants */}
        <div className="rounded-xl border border-cyan-500/30 bg-[#0D1520]/94 p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
            <span className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-400" />
              Recognized Departments, Incubations &amp; $150,000+ Startup Credit Grants
            </span>
            <span className="text-xs font-mono font-semibold text-emerald-400">
              Non-Dilutive Grants: {INSTITUTIONAL_BACKING.totalCreditGrantsUsd}+ Value
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            <OrgLogoTile org="dpiit" compact />
            <OrgLogoTile org="yc" compact />
            <OrgLogoTile org="iihmr" compact />
            <OrgLogoTile org="ima" compact />
            <OrgLogoTile org="iitm-htic" compact />
            <OrgLogoTile org="aws" compact />
            <OrgLogoTile org="nvidia" compact />
            <OrgLogoTile org="zoho" compact />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-lg bg-[#06090F] border border-emerald-500/25 p-3 space-y-1">
              <div className="font-mono text-[11px] text-emerald-400">Govt &amp; Global Validation</div>
              <div className="font-semibold text-white">Startup India (DPIIT) &amp; Y Combinator Shortlisted</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Officially DPIIT Recognized Startup India entity and Shortlisted by Y Combinator.
              </p>
            </div>

            <div className="rounded-lg bg-[#06090F] border border-cyan-500/25 p-3 space-y-1">
              <div className="font-mono text-[11px] text-cyan-300">IIHMR Incubation · Top 300+</div>
              <div className="font-semibold text-white">Medical Advisory &amp; IMA Compliance</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Shortlisted among 300+ Indian startups; professors &amp; medical pros guiding clinical validation, IMA regulations &amp; expert network.
              </p>
            </div>

            <div className="rounded-lg bg-[#06090F] border border-cyan-500/25 p-3 space-y-1">
              <div className="font-mono text-[11px] text-cyan-300">IIT Madras · HTIC Incubation</div>
              <div className="font-semibold text-white">Deep-Tech Labs, Experts &amp; Interns</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Incubated at IIT Madras HTIC with specialized labs, tech expert guidance &amp; engineering student intern support.
              </p>
            </div>

            <div className="rounded-lg bg-[#06090F] border border-amber-500/30 p-3 space-y-1">
              <div className="font-mono text-[11px] text-amber-300">$150,000 Startup Credits</div>
              <div className="font-semibold text-white">AWS $5K · NVIDIA GPU · Zoho Credits</div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Non-dilutive compute, cloud &amp; SaaS grants plus community accreditations from leading tech partners.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 02: Redone Avatar-Styled & Theme-Differentiated Founders Page (Zero LinkedIn Placeholders)
  if (chapterId === 'founders') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">
              Board of Directors &amp; Founding Leadership · StellarOne Health Technologies Pvt. Ltd.
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
              Proven Domain Veterans Across Healthcare RCM, AI &amp; Operations
            </h2>
          </div>
          <div className="text-xs font-mono text-emerald-300">
            50+ Combined Years · Distinct Functional Practice Leads
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FOUNDERS_DATA.map((f, idx) => {
            const theme = FOUNDER_THEMES[f.id] || FOUNDER_THEMES.praveen;
            return (
              <div
                key={f.id}
                className={`rounded-2xl border p-5 space-y-3.5 flex flex-col justify-between shadow-lg ${theme.cardClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3.5">
                    <FounderAvatarPortrait id={f.id} name={f.name} />
                    <div className="min-w-0 flex-1">
                      <div className={`text-[11px] font-mono ${theme.accentText}`}>
                        0{idx + 1} · {theme.monogram}
                      </div>
                      <h3 className="mt-0.5 text-lg font-semibold text-white">{f.name}</h3>
                      <div className={`text-xs font-medium leading-snug ${theme.roleText}`}>
                        {f.role}
                      </div>
                      <div className="mt-1 text-[11px] font-mono text-slate-400">
                        {f.experienceYears}
                      </div>
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-300 bg-black/25 rounded-lg px-3 py-2 border border-white/8">
                    <span className={`font-semibold ${theme.accentText}`}>Mandate: </span>
                    {f.domainFocus}
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-200 leading-relaxed pt-1">
                    {f.bioLines.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className={`font-mono ${theme.accentText}`}>—</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Chapter 03: Our Superintelligent Team with Character Portraits & Org Badges
  if (chapterId === 'team') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">
              Human Principal Architects + Character-Modeled Autonomous AI Workforce
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
              Our Superintelligent Team
            </h2>
          </div>
          <div className="text-xs font-mono text-cyan-300">
            Human-in-the-Loop Governance · Autonomous Execution
          </div>
        </div>

        {/* Core Human Architects & Execution Leads */}
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-emerald-300">
            01. Core Engineering, Automation &amp; Business Transformation Leadership
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CORE_HUMAN_TEAM.map((member) => (
              <div
                key={member.name}
                className="rounded-xl border border-white/10 bg-[#0D1520]/92 p-4 space-y-1.5"
              >
                <div className="text-sm font-semibold text-white">{member.name}</div>
                <div className="text-xs text-emerald-400 font-medium">{member.role}</div>
                <p className="text-[11px] text-slate-300 leading-relaxed pt-1 border-t border-white/8">
                  {member.specialty}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Autonomous Agent Workforce with HD Character Portraits + Product Market Valuations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
              <Bot className="w-3.5 h-3.5" />
              02. Autonomous AI Agent Workforce (Character Roster)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUPERINTELLIGENT_AGENTS.map((agent) => (
                <div
                  key={agent.name}
                  className="rounded-xl border border-cyan-500/20 bg-[#0D1520]/90 p-3 flex items-start gap-3"
                >
                  <AgentCharacterAvatar agentName={agent.name} />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-xs font-semibold text-white truncate">{agent.name}</div>
                    <div className="text-[10px] font-mono text-cyan-300 truncate">
                      {agent.division}
                    </div>
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      {agent.responsibility}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-2.5">
            <div className="text-xs font-semibold text-amber-300">
              03. Addressable Market Value Across Product Suite
            </div>
            <div className="rounded-xl border border-white/10 bg-[#0D1520]/92 p-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2 pb-2 border-b border-white/8">
                <span className="text-slate-300">Middle East RCM (RAAVAN + OneCode)</span>
                <span className="font-mono text-emerald-400 shrink-0">$8.32B → $21.68B</span>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-white/8">
                <span className="text-slate-300">UAE Healthcare RCM Segment</span>
                <span className="font-mono text-cyan-300 shrink-0">$528M → $880M+</span>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-white/8">
                <span className="text-slate-300">SMB &amp; Merchant AI (agentix.one)</span>
                <span className="font-mono text-white shrink-0">$18B+ MENA/India</span>
              </div>
              <div className="flex justify-between gap-2 pb-2 border-b border-white/8">
                <span className="text-slate-300">Digital Wellness &amp; Telehealth</span>
                <span className="font-mono text-white shrink-0">$68.5B+ Combined</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-300">Wellness &amp; Rehab Tourism (PALAI)</span>
                <span className="font-mono text-slate-300 shrink-0">$180B+ Global</span>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-500/25 bg-[#0D1520]/92 p-3.5 space-y-2">
              <div className="text-xs font-semibold text-emerald-300">
                Incubator &amp; Grant Ecosystem Partners
              </div>
              <div className="grid grid-cols-2 gap-2">
                <OrgLogoTile org="iihmr" compact />
                <OrgLogoTile org="iitm-htic" compact />
                <OrgLogoTile org="dpiit" compact />
                <OrgLogoTile org="yc" compact />
                <OrgLogoTile org="aws" compact />
                <OrgLogoTile org="nvidia" compact />
              </div>
            </div>
          </div>
        </div>

        {/* 04. Institutional Incubations, Medical Advisory & Startup Credit Grants */}
        <div className="rounded-xl border border-emerald-500/30 bg-[#0D1520]/94 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              04. Premier Institutional Incubations, Clinical Advisory &amp; $150,000+ Tech Support Ecosystem
            </div>
            <span className="text-[11px] font-mono text-cyan-300">
              DPIIT Recognized · YC Shortlisted · IIHMR &amp; IIT Madras HTIC
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg bg-[#06090F] border border-white/10 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">IIHMR Incubation (Top 300+ Cohort)</span>
                <OrgLogoTile org="ima" compact />
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Expert medical advisory by IIHMR&apos;s professors &amp; medical professionals, clinical validation, Indian Medical Association (IMA) regulations &amp; compliance guidance, and access to an expert healthcare community.
              </p>
            </div>

            <div className="rounded-lg bg-[#06090F] border border-white/10 p-3 space-y-1.5">
              <div className="font-semibold text-white">
                IIT Madras HTIC Incubation &amp; Tech Mentorship
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Backed by IIT Madras Healthcare Technology Innovation Centre (HTIC) providing deep-tech expert guidance, specialized R&amp;D labs, student intern support, and Startup India (DPIIT) &amp; Y Combinator shortlisting validation.
              </p>
            </div>

            <div className="rounded-lg bg-[#06090F] border border-amber-500/25 p-3 space-y-1.5">
              <div className="font-semibold text-amber-300">
                $150,000 Startup Credit Grants &amp; Tech Community
              </div>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] text-slate-200 font-mono">
                <span>• AWS: $5,000 Credits</span>
                <span>• NVIDIA GPU Credits</span>
                <span>• Zoho Startup Credits</span>
                <span>• Partner Tech Perks</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {INSTITUTIONAL_BACKING.communityNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 04: Ecosystem Focus Layers with HD 3D Metallic Subject Logos
  if (chapterId === 'focus') {
    const layers = [
      {
        title: '01. Enterprise & Clinical AI',
        emblem: MEDIA_ASSETS.rcmMetallicImg,
        products: 'RAAVAN · OneCode · Easy Med · stellaragents.in',
        flywheel:
          'Shared healthcare NLP, ICD-10/CPT audit graphs, ABHA/ABDM & Dubai NABIDH/eClaimLink readiness with HIPAA/DPDP-aligned governance.',
        anchor: 'Primary UAE RCM Revenue Wedge',
      },
      {
        title: '02. Small Business & Merchant AI',
        emblem: MEDIA_ASSETS.dubaiBridgeImg,
        products: 'Agentix One (agentix.one · Director & Partner: Vaidehi)',
        flywheel:
          'Live commercial AI agents + Zoho CRM/workflow services across 4 active clients, 1 pipeline, 20 shortlisted & 50+ qualified leads.',
        anchor: 'High-Velocity Live Cashflow',
      },
      {
        title: '03. Human Potential & Mind',
        emblem: MEDIA_ASSETS.cyberMetallicImg,
        products: 'OneUp · OneEd · OneHD · OneS',
        flywheel:
          'Unified behavioral coaching engine addressing corporate 8D wellness (Play/App Store imminent), student resilience, ADHD sprints & intimate health.',
        anchor: 'Recurring B2B2C SaaS Layer',
      },
      {
        title: '04. Living Lab & Rapid Civic AI',
        emblem: MEDIA_ASSETS.productPreviewImg,
        products: 'PALAI Sanctuary · T37 Emergency Command PWA',
        flywheel:
          'PALAI Vellore Siddha sanctuary (in talks with Tamil Nadu Govt, ring-fenced from UAE fund) + T37 Forest Dept rescue command PWA.',
        anchor: 'Phygital Lab & Execution Proof',
      },
    ];

    return (
      <div className="space-y-6">
        <div>
          <div className="text-xs text-slate-400">
            Business Focus Areas · Cross-Platform Synergy Matrix
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
            Four Integrated Layers Sharing One Core Agentic Engine
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {layers.map((layer) => (
            <div
              key={layer.title}
              className="rounded-xl border border-white/10 bg-[#0D1520]/90 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-mono text-emerald-400">{layer.anchor}</div>
                  <h3 className="mt-1 text-lg font-semibold text-white">{layer.title}</h3>
                </div>
                <img
                  src={layer.emblem}
                  alt={layer.title}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border border-white/15 shrink-0"
                />
              </div>
              <div className="text-xs font-mono text-slate-300">{layer.products}</div>
              <p className="text-sm text-slate-300 leading-relaxed">{layer.flywheel}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-emerald-500/25 bg-[#0D1520]/90 p-4 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">IIHMR &amp; IMA Aligned</div>
              <div className="text-slate-400 mt-0.5">Clinical validation &amp; statutory compliance oversight</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Building2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">ADHICS V2 &amp; PDPL</div>
              <div className="text-slate-400 mt-0.5">Aligned to HIPAA, DPDP India &amp; UAE healthcare cyber laws</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Layers className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">IIT Madras HTIC Labs</div>
              <div className="text-slate-400 mt-0.5">Deep-tech R&amp;D mentorship &amp; Mandatory HITL Audit</div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Globe2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-white">Clinic Chain Signed</div>
              <div className="text-slate-400 mt-0.5">Signed clinic &amp; medical centre group expansion active</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 05: Product Suite Explorer with 3-Layer Backdrop & 3rd Blurred Glassmorphic Layer Behind Description
  const filterOptions = [
    'All',
    'Enterprise & Clinical AI',
    'Small Business & Merchant AI',
    'Civic & Emergency AI',
    'Human Potential & Mind',
    'Physical Living Lab',
  ];

  const backdropMedia = getProductBackdropMedia(activeProduct.id);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs text-slate-400 flex flex-wrap items-center gap-2">
            <span>Official 2026 Product Portfolio Catalogue + T37 Command PWA</span>
            <span aria-hidden="true">·</span>
            <a
              href={PORTFOLIO_CATALOGUE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
            >
              <FileText className="w-3.5 h-3.5" />
              View Attached Catalogue PDF
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
            Product Suite, Stages &amp; Addressable Market Value
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#0D1520] border border-white/10">
          {filterOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setLayerFilter(opt)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                layerFilter === opt
                  ? 'bg-emerald-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {opt === 'Enterprise & Clinical AI'
                ? 'Clinical AI'
                : opt === 'Small Business & Merchant AI'
                  ? 'Agentix One'
                  : opt === 'Civic & Emergency AI'
                    ? 'T37 PWA'
                    : opt === 'Human Potential & Mind'
                      ? 'Wellness'
                      : opt === 'Physical Living Lab'
                        ? 'PALAI'
                        : `All (${PRODUCTS_DATA.length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Product Selector List */}
        <div className="lg:col-span-4 space-y-2 max-h-[420px] overflow-y-auto deck-scroll pr-1">
          {filteredProducts.map((prod) => {
            const active = prod.id === activeProduct.id;
            const thumb = getProductBackdropMedia(prod.id).emblemImg;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setSelectedProductId(prod.id)}
                className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${
                  active
                    ? 'border-emerald-400/70 bg-emerald-500/12'
                    : 'border-white/10 bg-[#0D1520]/85 hover:border-white/25'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={thumb}
                    alt={`${prod.name} emblem`}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-lg object-cover border border-white/10 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-white truncate">{prod.name}</span>
                      <span className="text-xs font-mono text-emerald-300 tabular-nums shrink-0">
                        {prod.stagePercent}%
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">{prod.currentStage}</div>
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full"
                    style={{
                      width: `${prod.stagePercent}%`,
                      backgroundColor: prod.accentHex,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detailed Product Inspector with 3rd Blurred Glassmorphic Background in Description Section */}
        <div className="relative lg:col-span-8 rounded-2xl border border-white/15 bg-[#06090F] overflow-hidden p-5 sm:p-6">
          {/* LAYER 1: Deep Accent Glow Surface */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute -top-24 -right-20 w-80 h-80 rounded-full opacity-30 blur-3xl"
              style={{ backgroundColor: activeProduct.accentHex }}
            />
            <div
              className="absolute -bottom-24 left-6 w-72 h-72 rounded-full opacity-20 blur-3xl"
              style={{ backgroundColor: '#06B6D4' }}
            />
          </div>

          {/* LAYER 2: HD Product & 3D Metallic Subject Images Placed Inside Background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={backdropMedia.heroImg}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-35 scale-105"
            />
            <img
              src={backdropMedia.emblemImg}
              alt=""
              referrerPolicy="no-referrer"
              className="absolute -right-8 -bottom-10 w-64 h-64 rounded-full object-cover opacity-40"
            />
          </div>

          {/* LAYER 3: 3rd Blurred Glassmorphic Surface Layer Sits Behind Product Description */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 backdrop-blur-xl bg-[#070C17]/74"
          >
            <div className="absolute right-8 top-24 w-64 h-36 rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-2xl blur-[1px] rotate-2 opacity-60" />
          </div>

          {/* LAYER 4: Sharp Foreground Description + Crisp HD Product Image Showcase */}
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-3.5">
              <div className="flex items-start gap-3.5">
                <img
                  src={backdropMedia.emblemImg}
                  alt={`${activeProduct.name} 3D metallic visual`}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-xl object-cover border border-white/20 shadow-lg shrink-0"
                />
                <div>
                  <div className="text-xs font-mono text-cyan-300">
                    {activeProduct.layer} · {backdropMedia.caption}
                  </div>
                  <h3 className="mt-0.5 text-xl sm:text-2xl font-semibold text-white">
                    {activeProduct.name} — {activeProduct.tagline}
                  </h3>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-400">Current Stage / ETA</div>
                <div className="text-sm font-mono font-semibold text-emerald-400">
                  {activeProduct.etaLaunch}
                </div>
              </div>
            </div>

            {/* Frosted Glassmorphic Description Box with HD UI Preview Strip */}
            <div className="rounded-xl border border-white/15 bg-white/[0.04] backdrop-blur-md p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <p className="text-sm text-slate-100 leading-relaxed flex-1">
                {activeProduct.overview}
              </p>
              <img
                src={backdropMedia.heroImg}
                alt={`${activeProduct.name} interface preview`}
                referrerPolicy="no-referrer"
                className="w-full sm:w-36 h-20 rounded-lg object-cover border border-white/15 shrink-0"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-[#06090F]/80 border border-white/10 p-3">
                <div className="text-slate-400">Verified Stage</div>
                <div className="mt-1 font-semibold text-white">{activeProduct.currentStage}</div>
              </div>

              <div className="rounded-lg bg-[#06090F]/80 border border-white/10 p-3">
                <div className="text-slate-400">Target Audience &amp; Region</div>
                <div className="mt-1 font-medium text-white">{activeProduct.audienceAndRegion}</div>
              </div>

              <div className="rounded-lg bg-[#06090F]/80 border border-white/10 p-3">
                <div className="text-slate-400">Market Opportunity</div>
                <div className="mt-1 font-medium text-cyan-300">
                  {activeProduct.marketOpportunity}
                </div>
              </div>

              <div className="rounded-lg bg-[#06090F]/80 border border-white/10 p-3">
                <div className="text-slate-400">Catalogue ROI / Benchmark</div>
                <div className="mt-1 font-medium text-emerald-300">
                  {activeProduct.roiSummary}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs text-slate-400">Core Capabilities</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {activeProduct.capabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">-</span>
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-cyan-500/25 bg-[#06090F]/85 px-3 py-2 text-xs text-cyan-200">
              <div>
                <span className="font-semibold text-white">₹1 Cr Dubai Fund Scope: </span>
                {activeProduct.fundAlignmentNote}
              </div>
              {activeProduct.id === 't37-command' ? (
                <OrgLogoTile org="tn-forest" compact />
              ) : activeProduct.id === 'raavan' || activeProduct.id === 'onecode' ? (
                <OrgLogoTile org="dha" compact />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
