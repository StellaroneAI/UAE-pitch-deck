import {
  ArrowRight,
  ExternalLink,
  Handshake,
  Landmark,
  Mail,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  DEAL_TERM_SOURCES,
  INDICATIVE_INVESTOR_BENCHMARKS,
  PARTNER_VS_INVESTOR_ROWS,
  formatInrLakhs,
} from '../../data/pitchData';
import { MEDIA_ASSETS } from '../MediaAssets';
import { OrgLogoTile } from '../OrgLogos';

interface TermsClosingSlidesProps {
  chapterId: 'terms-legal' | 'closing';
  askAmountInrLakhs: number;
  onJumpOverview?: () => void;
}

export default function TermsClosingSlides({
  chapterId,
  askAmountInrLakhs,
  onJumpOverview,
}: TermsClosingSlidesProps) {
  if (chapterId === 'terms-legal') {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400">
              UAE RCM Services Deal Structuring · Indicative Market Benchmarks &amp; Partner Terms
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold text-white">
              Partner vs. Investor Benefits, Indicative Terms &amp; Legal Clauses
            </h2>
          </div>
          <div className="text-xs font-mono text-emerald-300">
            Practical ROI Window: 14–20 Months (Projected)
          </div>
        </div>

        {/* Comparison Table: Partner vs Investor */}
        <div className="rounded-xl border border-white/10 bg-[#0D1520]/92 overflow-hidden">
          <div className="px-4 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-white">
              Partner vs. Investor Benefits Comparison
            </span>
            <span className="text-xs text-slate-400">Indicative Seed Round Options</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#06090F]/80 text-slate-400 border-b border-white/10">
                <tr>
                  <th className="py-2.5 px-4 font-medium">Dimension</th>
                  <th className="py-2.5 px-4 font-semibold text-emerald-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Landmark className="w-3.5 h-3.5" />
                      Seed Investor Track
                    </span>
                  </th>
                  <th className="py-2.5 px-4 font-semibold text-cyan-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Handshake className="w-3.5 h-3.5" />
                      UAE Strategic Partner Track
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-slate-300">
                {PARTNER_VS_INVESTOR_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-2.5 px-4 font-medium text-white">{row.dimension}</td>
                    <td className="py-2.5 px-4 text-slate-200">{row.investor}</td>
                    <td className="py-2.5 px-4 text-slate-200">{row.partner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fair Market Indicative Investor Terms + 10-20% Partner Track */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rounded-xl border border-emerald-500/30 bg-[#0D1520]/92 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-emerald-300">
                Investor Track — Fair Market Indicative Benchmarks
              </div>
              <span className="text-[11px] font-mono text-slate-400">Indicative Benchmarks</span>
            </div>

            <div className="space-y-2 text-xs">
              {INDICATIVE_INVESTOR_BENCHMARKS.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-white/8"
                >
                  <div>
                    <span className="font-medium text-white">{item.term}: </span>
                    <span className="text-slate-300">{item.benchmark}</span>
                  </div>
                  <span className="text-[11px] font-mono text-cyan-300">{item.source}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-[11px]">
              {DEAL_TERM_SOURCES.map((src) => (
                <a
                  key={src.label}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                >
                  {src.label.split(' (')[0]}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-cyan-500/30 bg-[#0D1520]/92 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-2.5">
              <div className="text-sm font-semibold text-cyan-300">
                Strategic Partner Track Terms
              </div>
              <div className="rounded-lg bg-[#06090F] border border-cyan-500/25 p-3">
                <div className="text-xs text-slate-400">Commercial Revenue / Margin Share</div>
                <div className="mt-1 text-2xl font-mono font-semibold text-white">
                  10% – 20%
                </div>
                <div className="mt-0.5 text-xs text-amber-300">
                  Subject to partnering terms &amp; UAE contract volume
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Designed for UAE healthcare operators, medical directors, or channel partners facilitating clinic onboarding for RAAVAN, OneCode, and cybersecurity retainers.
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 text-xs text-slate-300 space-y-1">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-emerald-400" />
                Legal &amp; IP Safeguards
              </div>
              <div>
                All RAAVAN, OneCode &amp; Agentix One core IP remains owned by StellarOne Health Technologies Pvt. Ltd.; UAE PDPL Law 45 &amp; ADHICS V2 indemnity baked into client MSAs.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 11: Clean, Share-Ready Final Closing Slide with connect@stellaragents.in & Org Badges
  return (
    <div className="py-4 sm:py-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="text-xs font-mono text-emerald-400">
            Seed Round · UAE Healthcare RCM &amp; Agentic AI Expansion
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white leading-[1.12]">
            Not Just an Idea — Production-Ready Agentic AI Scaling to Dubai
          </h2>
          <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
            With V1 OneCode ready to deploy, RAAVAN delivering a 117% Year-1 ROI benchmark, agentix.one live across 4 clients with 50+ qualified leads, a newly signed clinic &amp; medical centre group, and rapid mission-critical delivery proven on the T37 Command PWA—your {formatInrLakhs(askAmountInrLakhs)} partnership accelerates our UAE RCM &amp; cybersecurity footprint.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="mailto:connect@stellaragents.in,sarath@stellaragents.in?subject=StellarOne%20UAE%20RCM%20Seed%20Round%20Discussion"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Connect With Leadership
            </a>
            {onJumpOverview && (
              <button
                type="button"
                onClick={onJumpOverview}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 bg-[#0D1520] text-slate-100 font-medium text-sm hover:border-emerald-400/50 transition-colors cursor-pointer"
              >
                Return to Overview
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-emerald-500/30 bg-[#0D1520]/95 p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Executive Contact &amp; Platforms
            </div>
            <img
              src={MEDIA_ASSETS.rcmMetallicImg}
              alt="StellarOne 3D metallic healthcare AI emblem"
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-lg object-cover border border-white/15 shrink-0"
            />
          </div>

          <div className="space-y-3 text-sm border-t border-white/10 pt-4">
            <div>
              <div className="text-xs text-slate-400">Company</div>
              <div className="font-semibold text-white">
                StellarOne Health Technologies Private Limited
              </div>
              <div className="text-xs font-mono text-slate-400">CIN U62099TN2025PTC180074</div>
            </div>

            <div>
              <div className="text-xs text-slate-400">Leadership Inquiries</div>
              <div className="font-mono text-emerald-300 space-y-0.5 mt-0.5">
                <div>connect@stellaragents.in</div>
                <div className="text-xs text-cyan-300">sarath@stellaragents.in</div>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400">Live Ecosystem Domains</div>
              <div className="font-mono text-xs text-cyan-300 space-y-0.5 mt-0.5">
                <div>stellaronehealth.com</div>
                <div>stellaragents.in</div>
                <div>agentix.one (agentix.stellaragents.in)</div>
              </div>
            </div>

            <div>
              <div className="text-xs text-slate-400">Operations Base</div>
              <div className="text-xs text-slate-200">
                Chennai &amp; Bengaluru, India → Expanding to Dubai, UAE
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-2 border-t border-white/10">
        <OrgLogoTile org="dpiit" compact />
        <OrgLogoTile org="yc" compact />
        <OrgLogoTile org="iihmr" compact />
        <OrgLogoTile org="iitm-htic" compact />
        <OrgLogoTile org="aws" compact />
        <OrgLogoTile org="nvidia" compact />
        <OrgLogoTile org="zoho" compact />
      </div>
    </div>
  );
}

