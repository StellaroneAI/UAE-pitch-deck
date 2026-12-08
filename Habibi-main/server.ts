import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const distPath = path.resolve(__dirname, 'dist');
const hasDistBuild = fs.existsSync(path.join(distPath, 'index.html'));
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (hasDistBuild && process.env.NODE_ENV !== 'development');

let aiClient: GoogleGenAI | null = null;
let ttsAiClient: GoogleGenAI | null = null;

function getGeminiClients(): { ai: GoogleGenAI; ttsAi: GoogleGenAI } {
  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  if (!ttsAiClient) {
    // Dedicated v1beta client required for speechMetadata & speechConfig in @google/genai 3.x
    ttsAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return { ai: aiClient, ttsAi: ttsAiClient };
}

type VoiceLanguage = 'en' | 'ta' | 'kn';

const LANG_NAMES: Record<VoiceLanguage, string> = {
  en: 'English',
  ta: 'Tamil (written strictly in natural spoken Tamil script)',
  kn: 'Kannada (written strictly in natural spoken Kannada script)',
};

interface CachedVoiceClip {
  audioBase64: string;
  mimeType: string;
  narrationText: string;
}

const voiceCache = new Map<string, CachedVoiceClip>();
const MAX_CACHE_SIZE = 40;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/voice-explain', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'GEMINI_API_KEY is missing. Configure it in Settings > Secrets.',
      });
      return;
    }
    const { ai, ttsAi } = getGeminiClients();

    const body = req.body as {
      sectionId?: string;
      chapterId?: string;
      title?: string;
      language?: VoiceLanguage;
      script?: string;
      domSummary?: string;
    };

    const language: VoiceLanguage =
      body.language === 'ta' || body.language === 'kn' ? body.language : 'en';
    const chapterId = String(body.chapterId || 'opening').slice(0, 64);
    const title = String(body.title || 'StellarOne Health Pitch Section').slice(0, 160);
    const fallbackScript = String(body.script || '').slice(0, 800);
    const domSummary = String(body.domSummary || '').slice(0, 500);

    const cacheKey = `${chapterId}:${language}:${domSummary.slice(0, 140)}`;
    const cached = voiceCache.get(cacheKey);
    if (cached) {
      res.json(cached);
      return;
    }

    try {
      // 1. Draft concise, spoken pitch narration tailored to the clicked card/section & selected language
      let narrationText = fallbackScript;

      const textResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: [
                  `Pitch Chapter: ${title}`,
                  domSummary ? `Clicked Card/Section Content: ${domSummary}` : '',
                  fallbackScript ? `Baseline Summary: ${fallbackScript}` : '',
                ]
                  .filter(Boolean)
                  .join('\n\n'),
              },
            ],
          },
        ],
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction: `You are StellarOne Health Technologies' executive pitch voice narrator presenting to Dubai healthcare investors. Produce a crisp, warm, natural 2-to-3 sentence spoken explanation in ${LANG_NAMES[language]}. Write ONLY speakable prose (no markdown, no asterisks, no bullet points, no URLs). Mention key verified facts naturally.`,
        },
      });

      if (textResponse.text?.trim()) {
        narrationText = textResponse.text.trim();
      }

      // 2. Synthesize speech using Gemini 3.8 Flash Lite TTS (returns WAV base64 audio)
      const ttsResponse = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: narrationText,
                speechMetadata: {
                  style: 'Clear, authoritative, warm executive pitch presenter',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio =
        ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'Gemini TTS did not return audio data. Please try again.',
        });
        return;
      }

      const payload: CachedVoiceClip = {
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        narrationText,
      };

      if (voiceCache.size >= MAX_CACHE_SIZE) {
        const oldestKey = voiceCache.keys().next().value;
        if (oldestKey) voiceCache.delete(oldestKey);
      }
      voiceCache.set(cacheKey, payload);

      res.json(payload);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate Gemini voice explanation.';
      const status =
        message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StellarOne Pitch Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
