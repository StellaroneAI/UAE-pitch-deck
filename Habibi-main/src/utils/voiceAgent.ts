import { ChapterId } from '../data/pitchData';

export type VoiceLanguage = 'en' | 'ta' | 'kn';

export const VOICE_LANGUAGE_META: Record<
  VoiceLanguage,
  { code: VoiceLanguage; shortLabel: string; nativeLabel: string; locale: string }
> = {
  en: { code: 'en', shortLabel: 'EN', nativeLabel: 'English', locale: 'en-IN' },
  ta: { code: 'ta', shortLabel: 'TA', nativeLabel: 'தமிழ்', locale: 'ta-IN' },
  kn: { code: 'kn', shortLabel: 'KN', nativeLabel: 'ಕನ್ನಡ', locale: 'kn-IN' },
};

export interface VoiceExplainPayload {
  sectionId: string;
  chapterId: ChapterId;
  title: string;
  language: VoiceLanguage;
  locale: string;
  script: string;
  domSummary?: string;
}

export interface StellarVoiceAgentBridge {
  endpointUrl?: string;
  onExplain?: (payload: VoiceExplainPayload) => void | Promise<void>;
  stop?: () => void;
}

declare global {
  interface Window {
    __STELLAR_VOICE_AGENT__?: StellarVoiceAgentBridge;
  }
}

export const CHAPTER_NARRATION_SCRIPTS: Record<
  ChapterId,
  Record<VoiceLanguage, string>
> = {
  opening: {
    en: 'StellarOne Health Technologies is scaling Agentic AI for UAE Healthcare Revenue Cycle Management and Cybersecurity, backed by Startup India DPIIT recognition, Y Combinator shortlisting, IIHMR and IIT Madras HTIC incubations, and 150,000 dollars in startup credit grants.',
    ta: 'ஸ்டெல்லர் ஒன் ஹெல்த் டெக்னாலஜிஸ், துபாய் மற்றும் ஐக்கிய அரபு அமீரக சுகாதார ஆர்சிஎம் மற்றும் சைபர் பாதுகாப்பு சேவைகளுக்கான ஏஜென்டிக் ஏஐ தீர்வுகளை விரிவுபடுத்துகிறது. ஸ்டார்ட்அப் இந்தியா, ஒய் காம்பினேட்டர், ஐஐஎச்எம்ஆர் மற்றும் ஐஐடி மெட்ராஸ் எச்டிஐசி ஆதரவுடன் 1 லட்சத்து 50 ஆயிரம் டாலர் கிராண்ட் கிரெடிட்களைப் பெற்றுள்ளது.',
    kn: 'ಸ್ಟೆಲ್ಲರ್‌ಒನ್ ಹೆಲ್ತ್ ಟೆಕ್ನಾಲಜೀಸ್ ಯುಎಇ ಆರೋಗ್ಯ ಆರ್‌ಸಿಎಂ ಮತ್ತು ಸೈಬರ್ ಭದ್ರತೆಗಾಗಿ ಏಜೆಂಟಿಕ್ ಎಐ ಸೇವೆಗಳನ್ನು ವಿಸ್ತರಿಸುತ್ತಿದೆ. ಸ್ಟಾರ್ಟ್‌ಅಪ್ ಇಂಡಿಯಾ ಡಿಪಿಐಐಟಿ, ವೈ ಕಾಂಬಿನೇಟರ್, ಐಐಎಚ್‌ಎಂಆರ್ ಹಾಗೂ ಐಐಟಿ ಮದ್ರಾಸ್ ಎಚ್‌ಟಿಐಸಿ ಬೆಂಬಲದೊಂದಿಗೆ 1.5 ಲಕ್ಷ ಡಾಲರ್ ಕ್ರೆಡಿಟ್ ಗ್ರಾಂಟ್ ಹೊಂದಿದೆ.',
  },
  founders: {
    en: 'Our five-member Board of Directors brings over 50 combined years across US and Indian healthcare RCM operations, Agentic AI architecture, human resources, process excellence, and quality control.',
    ta: 'எங்கள் ஐந்து இயக்குநர்கள் குழு சுகாதார ஆர்சிஎம் செயல்பாடுகள், ஏஜென்டிக் ஏஐ கட்டமைப்பு, மனிதவள மேம்பாடு மற்றும் தரக் கட்டுப்பாட்டில் 50 ஆண்டுகளுக்கும் மேலான அனுபவத்தைக் கொண்டுள்ளது.',
    kn: 'ನಮ್ಮ ಐದು ನಿರ್ದೇಶಕರ ಮಂಡಳಿಯು ಆರೋಗ್ಯ ಆರ್‌ಸಿಎಂ ಕಾರ್ಯಾಚರಣೆಗಳು, ಏಜೆಂಟಿಕ್ ಎಐ ತಂತ್ರಜ್ಞಾನ, ಮಾನವ ಸಂಪನ್ಮೂಲ ಮತ್ತು ಗುಣಮಟ್ಟ ನಿಯಂತ್ರಣದಲ್ಲಿ 50ಕ್ಕೂ ಹೆಚ್ಚು ವರ್ಷಗಳ ಅನುಭವವನ್ನು ಹೊಂದಿದೆ.',
  },
  team: {
    en: 'Our Superintelligent Team pairs principal human architects with autonomous specialist AI agents like Captain Stellar and CyberCop, further strengthened by IIHMR medical advisory and IIT Madras HTIC engineering labs.',
    ta: 'எங்கள் சூப்பர் இன்டெலிஜென்ட் குழு மனித நிபுணர்களுடன் கேப்டன் ஸ்டெல்லர் மற்றும் சைபர்காப் போன்ற தன்னாட்சி ஏஐ ஏஜென்ட்களை இணைக்கிறது. இதற்கு ஐஐஎச்எம்ஆர் மருத்துவ ஆலோசனை மற்றும் ஐஐடி மெட்ராஸ் எச்டிஐசி ஆய்வகங்கள் துணை நிற்கின்றன.',
    kn: 'ನಮ್ಮ ಸೂಪರ್ ಇಂಟೆಲಿಜೆಂಟ್ ತಂಡವು ಪ್ರಮುಖ ತಂತ್ರಜ್ಞರ ಜೊತೆಗೆ ಕ್ಯಾಪ್ಟನ್ ಸ್ಟெல்லರ್ ಮತ್ತು ಸೈಬರ್‌ಕಾಪ್‌ನಂತಹ ಸ್ವಾಯತ್ತ ಎಐ ಏಜೆಂಟ್‌ಗಳನ್ನು ಒಳಗೊಂಡಿದೆ. ಐಐಎಚ್‌ಎಂಆರ್ ವೈದ್ಯಕೀಯ ಸಲಹೆ ಮತ್ತು ಐಐಟಿ ಮದ್ರಾಸ್ ಎಚ್‌ಟಿಐಸಿ ಪ್ರಯೋಗಾಲಯಗಳ ಬೆಂಬಲವಿದೆ.',
  },
  focus: {
    en: 'StellarOne connects four synergy layers: Enterprise Clinical AI led by RAAVAN and OneCode, Merchant AI through Agentix One, Human Potential Wellness apps, and our PALAI and T37 Emergency field systems.',
    ta: 'ஸ்டெல்லர் ஒன் நான்கு ஒருங்கிணைந்த தளங்களில் செயல்படுகிறது: மருத்துவ ஆர்சிஎம் ஏஐ, வணிக ஏஐ ஏஜென்டிக்ஸ் ஒன், நல்வாழ்வு செயலிகள், மற்றும் பாலை மற்றும் டி37 அவசரக்கால திட்டங்கள்.',
    kn: 'ಸ್ಟೆಲ್ಲರ್‌ಒನ್ ನಾಲ್ಕು ಸಮಗ್ರ ವಲಯಗಳಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ: ಕ್ಲಿನಿಕಲ್ ಆರ್‌ಸಿಎಂ ಎಐ, ಏಜೆಂಟಿಕ್ಸ್ ಒನ್ ವ್ಯಾಪಾರ ಎಐ, ವೆಲ್‌ನೆಸ್ ಆ್ಯಪ್‌ಗಳು, ಹಾಗೂ ಪಾಲೈ ಮತ್ತು ಟಿ37 ತುರ್ತು ಕಾರ್ಯಾಚರಣೆ ವ್ಯವಸ್ಥೆಗಳು.',
  },
  products: {
    en: 'Our product suite spans RAAVAN with 117 percent Year-1 ROI, OneCode V1 ready to deploy, live Agentix One across 4 clients, the T37 Forest Department rescue command PWA, Easy Med, OneUp, OneHD, OneEd, OneS, and PALAI.',
    ta: 'எங்கள் தயாரிப்புகளில் முதல் ஆண்டில் 117 சதவீதம் வருவாய் தரும் ராவண், தயார் நிலையில் உள்ள ஒன்கோட் வி1, 4 வாடிக்கையாளர்களுடன் செயல்படும் ஏஜென்டிக்ஸ் ஒன், மற்றும் வனத்துறை டி37 கமாண்ட் பிடபிள்யூஏ ஆகியவை அடங்கும்.',
    kn: 'ನಮ್ಮ ಉತ್ಪನ್ನಗಳಲ್ಲಿ ಮೊದಲ ವರ್ಷವೇ ಶೇ.117 ಆದಾಯ ನೀಡುವ ರಾವಣ್, ಸಿದ್ಧವಾಗಿರುವ ಒನ್‌ಕೋಡ್ ವಿ1, 4 ಗ್ರಾಹಕರೊಂದಿಗೆ ಲೈವ್ ಆಗಿರುವ ಏಜೆಂಟಿಕ್ಸ್ ಒನ್, ಮತ್ತು ಅರಣ್ಯ ಇಲಾಖೆಯ ಟಿ37 ಕಮಾಂಡ್ ಪಿಡಬ್ಲ್ಯೂಎ ಸೇರಿವೆ.',
  },
  'uae-market': {
    en: 'The Middle East RCM market grows from 8.32 billion dollars in 2024 to 21.68 billion dollars by 2033. Our live Dubai clinic ROI simulator transparently calculates denial recovery and 40 percent FTE effort automation.',
    ta: 'மத்திய கிழக்கு சுகாதார ஆர்சிஎம் சந்தை 2033க்குள் 21.68 பில்லியன் டாலராக வளர்கிறது. எங்கள் நேரடி துபாய் கிளினிக் ஆர்ஓஐ சிமுலேட்டர் கிளெய்ம் மறுப்பு மீட்பு மற்றும் 40 சதவீத பணிச்சுமை சேமிப்பை கணக்கிடுகிறது.',
    kn: 'ಮಧ್ಯಪ್ರಾಚ್ಯ ಆರ್‌ಸಿಎಂ ಮಾರುಕಟ್ಟೆ 2033ರ ವೇಳೆಗೆ 21.68 ಬಿಲಿಯನ್ ಡಾಲರ್‌ಗೆ ಬೆಳೆಯಲಿದೆ. ನಮ್ಮ ದುಬೈ ಕ್ಲಿನಿಕ್ ಆರ್‌ಒಐ ಸಿಮ್ಯುಲೇಟರ್ ಕ್ಲೈಮ್ ವಸೂಲಾತಿ ಮತ್ತು ಶೇ.40 ಕಾರ್ಯಕ್ಷಮತೆ ಉಳಿತಾಯವನ್ನು ತೋರಿಸುತ್ತದೆ.',
  },
  'rcm-cyber': {
    en: 'UAE mandates like MoHAP 50 percent Agentic AI adoption, DoH ADHICS V2 cybersecurity controls, NESA, and DHA eClaimLink create urgent demand for our bundled RAAVAN, OneCode, and CyberCop defense stack.',
    ta: 'யுஏஇ சுகாதார அமைச்சகத்தின் 50 சதவீத ஏஜென்டிக் ஏஐ இலக்கு, ஏடிஹெச்ஐசிஎஸ் வி2 சைபர் பாதுகாப்பு மற்றும் இ-கிளெய்ம்லிங்க் விதிமுறைகள் எங்கள் ராவண், ஒன்கோட் மற்றும் சைபர்காப் சேவைகளுக்கு பெரும் தேவையை உருவாக்குகின்றன.',
    kn: 'ಯುಎಇ ಆರೋಗ್ಯ ಸಚಿವಾಲಯದ ಶೇ.50 ಎಐ ಗುರಿ, ಎಡಿಹೆಚ್‌ಐಸಿಎಸ್ ವಿ2 ಸೈಬರ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಇ-ಕ್ಲೈಮ್‌ಲಿಂಕ್ ನಿಯಮಗಳು ನಮ್ಮ ರಾವಣ್, ಒನ್‌ಕೋಡ್ ಹಾಗೂ ಸೈಬರ್‌ಕಾಪ್ ಸೇವೆಗಳಿಗೆ ಬಲವಾದ ಬೇಡಿಕೆ ತಂದಿವೆ.',
  },
  'dubai-compliance': {
    en: 'Dubai Phase-1 expansion utilizes IFZA or Dtec Free Zone setup at roughly 22,500 to 40,000 dirhams alongside UAE PDPL health data residency, ADHICS cybersecurity hardening, and high-margin commercial retainers.',
    ta: 'துபாய் முதல் கட்ட விரிவாக்கத்தில் ஐஎஃப்இசட்ஏ அல்லது டிடெக் ஃப்ரீ சோன் பதிவு, யுஏஇ பிடிபிஎல் தரவு பாதுகாப்பு மற்றும் 70 சதவீதத்திற்கும் அதிகமான லாப வரம்பு கொண்ட சேவை கட்டணங்கள் அடங்கும்.',
    kn: 'ದುಬೈ ಮೊದಲ ಹಂತದ ವಿಸ್ತರಣೆಯು ಐಎಫ್‌ಝಡ್‌ಎ ಅಥವಾ ಡಿಟೆಕ್ ಫ್ರೀ ಝೋನ್ ನೋಂದಣಿ, ಯುಎಇ ಪಿಡಿಪಿಎಲ್ ಡೇಟಾ ಭದ್ರತೆ ಮತ್ತು ಶೇ.70ಕ್ಕೂ ಹೆಚ್ಚಿನ ಲಾಭಾಂಶದ ಸೇವಾ ದರಗಳನ್ನು ಒಳಗೊಂಡಿದೆ.',
  },
  'fund-ask': {
    en: 'We are raising 50 lakh rupees allocated across Dubai expansion, resilient UAE infrastructure, and operational reserves, multiplied by 150,000 dollars in non-dilutive AWS, NVIDIA GPU, and Zoho startup credits.',
    ta: 'துபாய் விரிவாக்கம், கட்டமைப்பு மற்றும் செயல்பாட்டு இருப்புக்காக 50 லட்சம் ரூபாய் முதலீடு கோருகிறோம். இதனுடன் 1.5 லட்சம் டாலர் மதிப்புள்ள ஏடபிள்யூஎஸ், என்விடியா மற்றும் ஜோஹோ கிரெடிட்கள் செலவை வெகுவாகக் குறைக்கின்றன.',
    kn: 'ದುಬೈ ವಿಸ್ತರಣೆ, ಮೂಲಸೌಕರ್ಯ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆ ಮೀಸಲಿಗಾಗಿ ನಾವು 50 ಲಕ್ಷ ರೂಪಾಯಿ ಹೂಡಿಕೆಯನ್ನು ಕೇಳುತ್ತಿದ್ದೇವೆ. ಇದಕ್ಕೆ ಪೂರಕವಾಗಿ 1.5 ಲಕ್ಷ ಡಾಲರ್ ಎಡಬ್ಲ್ಯೂಎಸ್, ಎನ್‌ವಿಡಿಯಾ ಮತ್ತು ಜೊಹೊ ಕ್ರೆಡಿಟ್‌ಗಳು ಬೆಂಬಲ ನೀಡುತ್ತವೆ.',
  },
  'terms-legal': {
    en: 'We offer two structured tracks: a seed investor instrument benchmarked to standard iSAFE and YC SAFE terms with 14 to 20 month operational ROI, and a 10 to 20 percent Strategic UAE Partner revenue-share track.',
    ta: 'முதலீட்டாளர்களுக்கு சர்வதேச சேஃப் மற்றும் ஐசேஃப் தரநிலை ஒப்பந்தங்களும், யுஏஇ வணிக கூட்டாளர்களுக்கு ஒப்பந்தத்தின் அடிப்படையில் 10 முதல் 20 சதவீத வருவாய் பகிர்வு திட்டமும் வழங்கப்படுகிறது.',
    kn: 'ಹೂಡಿಕೆದಾರರಿಗೆ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಸೇಫ್ ಮತ್ತು ಐಸೇಫ್ ಮಾದರಿಯ ಒಪ್ಪಂದಗಳು ಹಾಗೂ ಯುಎಇ ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರರಿಗೆ ಒಪ್ಪಂದದ ಪ್ರಕಾರ ಶೇ.10ರಿಂದ 20 ಆದಾಯ ಹಂಚಿಕೆ ಆಯ್ಕೆಗಳಿವೆ.',
  },
  closing: {
    en: 'StellarOne Health Technologies is ready for Dubai scale. Reach leadership at connect at stellaragents dot in or sarath at stellaragents dot in to schedule a live RAAVAN and OneCode walkthrough.',
    ta: 'ஸ்டெல்லர் ஒன் ஹெல்த் டெக்னாலஜிஸ் துபாய் விரிவாக்கத்திற்குத் தயாராக உள்ளது. நேரடி விளக்கத்திற்கு connect@stellaragents.in அல்லது sarath@stellaragents.in மின்னஞ்சலில் தொடர்பு கொள்ளவும்.',
    kn: 'ಸ್ಟೆಲ್ಲರ್‌ಒನ್ ಹೆಲ್ತ್ ಟೆಕ್ನಾಲಜೀಸ್ ದುಬೈ ವಿಸ್ತರಣೆಗೆ ಸಿದ್ಧವಾಗಿದೆ. ನೇರ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ connect@stellaragents.in ಅಥವಾ sarath@stellaragents.in ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.',
  },
};

let activeAudioElement: HTMLAudioElement | null = null;
let activeAbortController: AbortController | null = null;

export function stopVoiceExplanation(): void {
  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (typeof window !== 'undefined' && window.__STELLAR_VOICE_AGENT__?.stop) {
    window.__STELLAR_VOICE_AGENT__.stop();
  }
}

export async function triggerVoiceExplanation(
  payload: VoiceExplainPayload,
  callbacks?: {
    onAudioEnd?: () => void;
    onError?: (message: string) => void;
  },
): Promise<void> {
  if (typeof window === 'undefined') return;

  stopVoiceExplanation();

  const controller = new AbortController();
  activeAbortController = controller;

  window.dispatchEvent(
    new CustomEvent<VoiceExplainPayload>('stellar:explain-section', {
      detail: payload,
    }),
  );

  // 1. Custom registered JS Voice Agent handler takes priority if explicitly attached
  const bridge = window.__STELLAR_VOICE_AGENT__;
  if (bridge?.onExplain) {
    await bridge.onExplain(payload);
    return;
  }

  // 2. Call server-side Gemini Voice Agent API (/api/voice-explain) or custom override URL
  const apiUrl =
    bridge?.endpointUrl ||
    (import.meta.env?.VITE_VOICE_AGENT_API_URL as string | undefined) ||
    '/api/voice-explain';

  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!res.ok) {
      let errMsg = `Voice request failed (${res.status})`;
      try {
        const errBody = (await res.json()) as { error?: string };
        if (errBody?.error) errMsg = errBody.error;
      } catch {
        // ignore JSON parse failure
      }
      callbacks?.onError?.(errMsg);
      return;
    }

    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('audio/')) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      activeAudioElement = audio;
      audio.onended = () => {
        URL.revokeObjectURL(url);
        activeAudioElement = null;
        callbacks?.onAudioEnd?.();
      };
      await audio.play();
      return;
    }

    const data = (await res.json()) as {
      audioBase64?: string;
      mimeType?: string;
      audioUrl?: string;
      error?: string;
    };

    if (data.error) {
      callbacks?.onError?.(data.error);
      return;
    }

    if (data.audioBase64) {
      const mime = data.mimeType || 'audio/wav';
      const audio = new Audio(`data:${mime};base64,${data.audioBase64}`);
      activeAudioElement = audio;
      audio.onended = () => {
        activeAudioElement = null;
        callbacks?.onAudioEnd?.();
      };
      await audio.play();
      return;
    }

    if (data.audioUrl) {
      const audio = new Audio(data.audioUrl);
      activeAudioElement = audio;
      audio.onended = () => {
        activeAudioElement = null;
        callbacks?.onAudioEnd?.();
      };
      await audio.play();
      return;
    }

    callbacks?.onError?.('Gemini voice endpoint returned an empty audio response.');
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') return;
    callbacks?.onError?.(
      err instanceof Error ? err.message : 'Unable to reach Gemini Voice Agent API.',
    );
  }
}
