import { MouseEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  RotateCcw,
  ScrollText,
  Volume2,
  VolumeX,
} from 'lucide-react';
import Stellar3DStage from './components/Stellar3DStage';
import OverviewSlides from './components/slides/OverviewSlides';
import UaeMarketSlides from './components/slides/UaeMarketSlides';
import DubaiFinancialSlides, {
  CapitalAllocationState,
} from './components/slides/DubaiFinancialSlides';
import TermsClosingSlides from './components/slides/TermsClosingSlides';
import { CHAPTERS, ChapterId, ChapterMeta } from './data/pitchData';
import {
  CHAPTER_NARRATION_SCRIPTS,
  VOICE_LANGUAGE_META,
  VoiceLanguage,
  stopVoiceExplanation,
  triggerVoiceExplanation,
} from './utils/voiceAgent';

const NAV_GROUPS: Array<{
  label: 'Overview' | 'Team' | 'Products' | 'UAE Market' | 'Financials';
  target: ChapterId;
}> = [
  { label: 'Overview', target: 'opening' },
  { label: 'Team', target: 'team' },
  { label: 'Products', target: 'products' },
  { label: 'UAE Market', target: 'uae-market' },
  { label: 'Financials', target: 'fund-ask' },
];

const VOICE_LANG_ORDER: VoiceLanguage[] = ['en', 'ta', 'kn'];

export default function App() {
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [scrollDeckMode, setScrollDeckMode] = useState<boolean>(false);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [cameraResetSignal, setCameraResetSignal] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [voiceLang, setVoiceLang] = useState<VoiceLanguage>(() => {
    try {
      const saved = window.localStorage.getItem('stellar_voice_lang');
      if (saved === 'en' || saved === 'ta' || saved === 'kn') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });
  const [speakingChapter, setSpeakingChapter] = useState<string | null>(null);
  const [voiceLoading, setVoiceLoading] = useState<boolean>(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const [capitalState, setCapitalState] = useState<CapitalAllocationState>({
    askAmountInrLakhs: 100,
    dubaiExpansionPct: 44,
    infrastructurePct: 36,
    operationalReservesPct: 20,
  });

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const activeChapter = CHAPTERS[chapterIndex] || CHAPTERS[0];

  const handleSelectVoiceLang = (lang: VoiceLanguage) => {
    setVoiceLang(lang);
    setVoiceError(null);
    try {
      window.localStorage.setItem('stellar_voice_lang', lang);
    } catch {
      // ignore storage errors
    }
    stopVoiceExplanation();
    setSpeakingChapter(null);
    setVoiceLoading(false);
  };

  // Track window scroll to drive 3D canvas reactivity smoothly
  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const norm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(norm);

      if (scrollDeckMode) {
        const mid = window.innerHeight * 0.42;
        for (let i = 0; i < CHAPTERS.length; i++) {
          const el = sectionRefs.current[CHAPTERS[i].id];
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= mid && rect.bottom >= mid) {
              setChapterIndex(i);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollDeckMode]);

  // React smoothly to wheel scroll in Slide Mode
  useEffect(() => {
    if (scrollDeckMode) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 4) return;
      setScrollProgress((prev) => {
        const next = prev + e.deltaY * 0.0008;
        return Math.min(1, Math.max(0, next));
      });
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [scrollDeckMode]);

  const jumpToChapter = useCallback(
    (id: ChapterId) => {
      const idx = CHAPTERS.findIndex((c) => c.id === id);
      if (idx === -1) return;
      stopVoiceExplanation();
      setSpeakingChapter(null);
      setVoiceLoading(false);
      setVoiceError(null);
      setChapterIndex(idx);
      if (scrollDeckMode) {
        sectionRefs.current[id]?.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [scrollDeckMode],
  );

  const goNext = useCallback(() => {
    stopVoiceExplanation();
    setSpeakingChapter(null);
    setVoiceLoading(false);
    setVoiceError(null);
    const nextIdx = (chapterIndex + 1) % CHAPTERS.length;
    setChapterIndex(nextIdx);
    if (scrollDeckMode) {
      sectionRefs.current[CHAPTERS[nextIdx].id]?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    }
  }, [chapterIndex, scrollDeckMode]);

  const goPrev = useCallback(() => {
    stopVoiceExplanation();
    setSpeakingChapter(null);
    setVoiceLoading(false);
    setVoiceError(null);
    const prevIdx = (chapterIndex - 1 + CHAPTERS.length) % CHAPTERS.length;
    setChapterIndex(prevIdx);
    if (scrollDeckMode) {
      sectionRefs.current[CHAPTERS[prevIdx].id]?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    }
  }, [chapterIndex, scrollDeckMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  // Horizontal swipe navigates between chapters
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let tracking = false;
    const isScrollable = (el: HTMLElement | null) => {
      while (el && el !== document.body) {
        if (el.scrollWidth > el.clientWidth + 1 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };
    const onStart = (e: TouchEvent) => {
      const t = e.target as HTMLElement | null;
      tracking =
        e.touches.length === 1 &&
        !t?.closest('input, textarea, select, canvas, [data-no-swipe]') &&
        !isScrollable(t);
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0) goNext();
      else goPrev();
    };
    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchend', onEnd);
    };
  }, [goNext, goPrev]);

  const handleSectionVoiceClick = useCallback(
    async (e: MouseEvent<HTMLElement>, chapter: ChapterMeta) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a, input, select, textarea, label, [data-no-voice]')) {
        return;
      }
      if (window.getSelection()?.toString().trim()) {
        return;
      }

      const block = target.closest('.rounded-xl, .rounded-2xl, .rounded-lg') as HTMLElement | null;
      const domSummary = block?.innerText?.trim().slice(0, 420);
      const langMeta = VOICE_LANGUAGE_META[voiceLang];
      const script = CHAPTER_NARRATION_SCRIPTS[chapter.id][voiceLang];

      setVoiceError(null);
      setVoiceLoading(true);
      setSpeakingChapter(chapter.id);

      await triggerVoiceExplanation(
        {
          sectionId: chapter.id,
          chapterId: chapter.id,
          title: chapter.title,
          language: voiceLang,
          locale: langMeta.locale,
          script,
          domSummary,
        },
        {
          onAudioEnd: () => {
            setSpeakingChapter(null);
            setVoiceLoading(false);
          },
          onError: (msg) => {
            setSpeakingChapter(null);
            setVoiceLoading(false);
            setVoiceError(msg);
          },
        },
      );
      setVoiceLoading(false);
    },
    [voiceLang],
  );

  const fundHeights = useMemo(() => {
    const sum = Math.max(
      1,
      capitalState.dubaiExpansionPct +
        capitalState.infrastructurePct +
        capitalState.operationalReservesPct,
    );
    const askFactor = Math.min(1.25, Math.max(0.45, capitalState.askAmountInrLakhs / 150));
    const dubai = (capitalState.dubaiExpansionPct / sum) * askFactor;
    const infra = (capitalState.infrastructurePct / sum) * askFactor;
    const res = (capitalState.operationalReservesPct / sum) * askFactor;
    return [
      Math.min(1, dubai * 1.45),
      Math.min(1, infra * 1.45),
      Math.min(1, ((dubai + infra) / 2) * 1.3),
      Math.min(1, res * 1.6),
      Math.min(1, askFactor * 0.9),
    ];
  }, [capitalState]);

  const handle3DNodeSelect = useCallback(
    (label: string) => {
      if (label.includes('Enterprise')) jumpToChapter('uae-market');
      else if (label.includes('Human Potential')) jumpToChapter('products');
      else if (label.includes('PALAI')) jumpToChapter('focus');
      else if (label.includes('Agentix')) jumpToChapter('products');
    },
    [jumpToChapter],
  );

  const renderChapterBody = (chap: ChapterMeta) => {
    if (
      chap.id === 'opening' ||
      chap.id === 'founders' ||
      chap.id === 'team' ||
      chap.id === 'focus' ||
      chap.id === 'products'
    ) {
      return (
        <OverviewSlides
          chapterId={chap.id}
          askAmountInrLakhs={capitalState.askAmountInrLakhs}
          onJumpChapter={(target) => jumpToChapter(target)}
        />
      );
    }
    if (chap.id === 'uae-market' || chap.id === 'rcm-cyber') {
      return <UaeMarketSlides chapterId={chap.id} />;
    }
    if (chap.id === 'dubai-compliance' || chap.id === 'fund-ask') {
      return (
        <DubaiFinancialSlides
          chapterId={chap.id}
          capitalState={capitalState}
          onUpdateCapital={setCapitalState}
        />
      );
    }
    return (
      <TermsClosingSlides
        chapterId={chap.id as 'terms-legal' | 'closing'}
        askAmountInrLakhs={capitalState.askAmountInrLakhs}
        onJumpOverview={() => jumpToChapter('opening')}
      />
    );
  };

  return (
    <div className="relative min-h-screen w-full text-slate-100 flex flex-col">
      {/* 1. Scroll-Reactive 3D Spatial WebGL Viewport */}
      <Stellar3DStage
        activeChapter={activeChapter}
        exploded={false}
        autoOrbit={false}
        cameraResetSignal={cameraResetSignal}
        scrollProgress={scrollProgress}
        fundHeights={fundHeights}
        onNodeSelect={handle3DNodeSelect}
      />

      {/* 2. Top Bar Contract: Exactly 3 Zones separated by gap-8 */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-8 px-6 py-3.5 border-b border-white/10 bg-[#06090F]/92 no-print">
        <button
          type="button"
          onClick={() => jumpToChapter('opening')}
          className="text-lg font-display font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-emerald-300 transition-colors"
        >
          StellarOne Health
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          {NAV_GROUPS.map((nav) => {
            const isActive =
              activeChapter.navGroup === nav.label ||
              (nav.label === 'Financials' && activeChapter.navGroup === 'Terms');
            return (
              <button
                key={nav.label}
                type="button"
                onClick={() => jumpToChapter(nav.target)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-white border-emerald-400'
                    : 'border-transparent hover:text-slate-100'
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => jumpToChapter('closing')}
            className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Partner With Us
          </button>
        </div>
      </header>

      {/* 3. Direct Instant Slide Stage (Section Click Triggers Voice Agent) */}
      {!scrollDeckMode && (
        <main className="relative z-10 flex-1 flex items-start justify-center px-4 sm:px-6 pt-5 pb-28 pointer-events-none">
          <section
            data-voice-section={activeChapter.id}
            data-voice-lang={voiceLang}
            onClick={(e) => handleSectionVoiceClick(e, activeChapter)}
            title="Click section to explain via Voice Agent"
            className="pointer-events-auto w-full max-w-6xl rounded-2xl border border-white/12 bg-[#070B13]/88 p-5 sm:p-7 shadow-2xl cursor-pointer"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-2.5 text-xs text-slate-400">
                <span className="font-mono text-emerald-400">
                  {activeChapter.index} / {CHAPTERS.length.toString().padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.shortLabel}</span>
              </div>
              <div className="text-xs text-slate-400 font-mono">
                connect@stellaragents.in · Click section for audio brief
              </div>
            </div>

            {renderChapterBody(activeChapter)}
          </section>
        </main>
      )}

      {/* Continuous Scrollable Pitch Mode */}
      {scrollDeckMode && (
        <main className="relative z-10 flex-1 flex flex-col items-center gap-10 px-4 sm:px-6 pt-6 pb-32 pointer-events-none">
          {CHAPTERS.map((chap) => (
            <section
              key={chap.id}
              data-voice-section={chap.id}
              data-voice-lang={voiceLang}
              onClick={(e) => handleSectionVoiceClick(e, chap)}
              ref={(el) => {
                sectionRefs.current[chap.id] = el;
              }}
              className="pointer-events-auto w-full max-w-6xl rounded-2xl border border-white/12 bg-[#070B13]/88 p-5 sm:p-7 shadow-2xl scroll-mt-20 cursor-pointer"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                  <span className="font-mono text-emerald-400">
                    {chap.index} / {CHAPTERS.length.toString().padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{chap.shortLabel}</span>
                </div>
                <span className="text-xs text-slate-400">{chap.title}</span>
              </div>
              {renderChapterBody(chap)}
            </section>
          ))}
        </main>
      )}

      {/* 4. Subtle Low-Visibility Corner Voice Agent Language Switcher (English / தமிழ் / ಕನ್ನಡ) */}
      <div
        data-no-voice="true"
        className={`fixed bottom-3 right-3 z-30 transition-opacity duration-200 no-print flex flex-col items-end gap-1 ${
          voiceError || voiceLoading
            ? 'opacity-90'
            : 'opacity-30 hover:opacity-95 focus-within:opacity-95'
        }`}
      >
        {voiceError && (
          <div className="max-w-[260px] rounded-md border border-amber-500/40 bg-[#0B111C]/95 px-2.5 py-1 text-[10px] text-amber-200">
            {voiceError}
          </div>
        )}
        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#06090F]/85 px-1.5 py-1 text-[10px] text-slate-400">
          <Volume2
            className={`w-3 h-3 ml-0.5 shrink-0 ${
              voiceLoading ? 'text-emerald-400' : 'text-slate-400'
            }`}
          />
          {VOICE_LANG_ORDER.map((code) => {
            const meta = VOICE_LANGUAGE_META[code];
            const active = voiceLang === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleSelectVoiceLang(code)}
                title={`Audio language: ${meta.nativeLabel}`}
                className={`px-1.5 py-0.5 rounded font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white/15 text-slate-100'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {meta.nativeLabel}
              </button>
            );
          })}
          {(speakingChapter || voiceLoading) && (
            <button
              type="button"
              onClick={() => {
                stopVoiceExplanation();
                setSpeakingChapter(null);
                setVoiceLoading(false);
              }}
              title="Stop voice explanation"
              className="p-0.5 rounded text-slate-400 hover:text-white cursor-pointer"
            >
              <VolumeX className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* 5. Streamlined Collapsible Bottom Control Dock */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 z-30 no-print ${
          dockCollapsed ? 'translate-y-[calc(100%-34px)] bottom-0' : 'bottom-4 translate-y-0'
        }`}
        style={{ maxWidth: 'min(920px, 95vw)', width: '100%' }}
      >
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setDockCollapsed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-t-lg border border-b-0 border-white/12 bg-[#0D1520]/95 text-[11px] font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Show Controls
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Hide Controls
              </>
            )}
          </button>
        </div>

        <div className="rounded-xl border border-white/12 bg-[#0D1520]/96 px-3 sm:px-4 py-2.5 shadow-2xl flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="p-1.5 rounded-lg border border-white/10 bg-[#06090F] text-slate-300 hover:text-white hover:border-emerald-400/50 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1 overflow-x-auto max-w-[320px] sm:max-w-none">
              {CHAPTERS.map((chap, idx) => {
                const active = idx === chapterIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => jumpToChapter(chap.id)}
                    title={`${chap.index}. ${chap.shortLabel}`}
                    className={`px-2 py-1 rounded text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-emerald-500 text-slate-950 font-semibold'
                        : 'bg-[#06090F] text-slate-400 hover:text-white'
                    }`}
                  >
                    {chap.index}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="p-1.5 rounded-lg border border-white/10 bg-[#06090F] text-slate-300 hover:text-white hover:border-emerald-400/50 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setScrollDeckMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scrollDeckMode
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                  : 'border-white/10 bg-[#06090F] text-slate-300 hover:text-white'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" />
              {scrollDeckMode ? 'Scroll Pitch' : 'Slide Mode'}
            </button>

            <button
              type="button"
              onClick={() => setCameraResetSignal((s) => s + 1)}
              title="Reset camera angle"
              className="p-1.5 rounded-lg border border-white/10 bg-[#06090F] text-slate-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
