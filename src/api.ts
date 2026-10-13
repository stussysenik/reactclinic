// Groq wiring (OpenAI-compatible endpoint). Falls back to dummy data in
// data.ts when no key is set. Expected .env.local:
//   VITE_GROQ_API_KEY=gsk-...
//   VITE_GROQ_MODEL=qwen/qwen3.8-27b (optional)

const apiKey = import.meta.env.VITE_GROQ_API_KEY as string | undefined;

export const groqModel =
  ((import.meta.env.VITE_GROQ_MODEL as string | undefined) || '').trim() ||
  'qwen/qwen3.8-27b';

export const usingLiveApi = Boolean(apiKey);

const CHAT_URL = 'https://api.groq.com/openai/v1/chat/completions';

const SYSTEM =
  'You are ReactClinic, a diagnostic React tutor. Explain the diagnosed concept gap precisely and briefly. ' +
  'No filler, no hype, no markdown headings. Plain sentences or short numbered steps only. ' +
  'End with one line starting with "Prevention: " stating the pattern to internalize.';

const MODE_HINT: Record<string, string> = {
  Analogy: 'Use one short real-world analogy, then the concrete rule.',
  Steps: 'Answer as numbered steps, max 5.',
  Formal: 'Answer precisely, docs-style. Cite the react.dev page name.',
  Visual: 'Answer as an ASCII decision flow (arrows, max 6 lines), then one rule line.',
  Diff: 'Answer as Wrong vs. Right code lines with one-line reason each.',
};

export async function explainWithGroq(
  symptom: string,
  diagnosis: string,
  mode: string,
): Promise<string> {
  if (!apiKey) throw new Error('No API key set.');
  const res = await fetch(CHAT_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: groqModel,
      temperature: 0.4,
      max_tokens: 500,
      messages: [
        { role: 'system', content: SYSTEM },
        {
          role: 'user',
          content: `Symptom: ${symptom}\nDiagnosis: ${diagnosis}\nMode: ${mode}. ${MODE_HINT[mode] ?? ''}`,
        },
      ],
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Groq ${res.status}: ${text.slice(0, 160)}`);
  }
  const data = await res.json();
  const content: string | undefined = data?.choices?.[0]?.message?.content;
  if (!content?.trim()) throw new Error('Empty response from model.');
  return content.trim();
}
