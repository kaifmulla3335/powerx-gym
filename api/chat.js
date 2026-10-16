export const config = { runtime: 'edge' };

const GROQ_MODELS = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b'];

async function attempt(url, key, model, messages, headers = {}) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify({
      model, max_tokens: 3500, temperature: 0.7, messages,
      ...(url.includes('groq.com') ? { reasoning_effort: 'low' } : {}),
    }),
    signal: AbortSignal.timeout(12000),
  });
  const data = await response.json().catch(() => ({}));
  const content = data.choices?.[0]?.message?.content;
  if (response.ok && typeof content === 'string' && content.trim()) return { text: content };
  return { error: `${model}: ${response.status} ${data.error?.message || 'empty response'}` };
}

export default async function handler(req) {
  if (req.method !== 'POST') return Response.json({ ok: false, error: 'Method not allowed' }, { status: 405 });

  let messages;
  try { ({ messages } = await req.json()); } catch { /* invalid JSON */ }
  if (!Array.isArray(messages) || !messages.length || messages.some(m => !['system', 'user', 'assistant'].includes(m.role) || typeof m.content !== 'string')) {
    return Response.json({ ok: false, error: 'Invalid messages' }, { status: 400 });
  }

  const groqKey = process.env.GROQ_API_KEY;
  const routerKey = process.env.OPENROUTER_API_KEY;
  if (!groqKey && !routerKey) {
    return Response.json({ ok: false, error: 'AI service is not configured. Add GROQ_API_KEY or OPENROUTER_API_KEY in Vercel environment variables.' }, { status: 503 });
  }

  const errors = [];
  const providers = [
    ...GROQ_MODELS.map(model => ({ key: groqKey, url: 'https://api.groq.com/openai/v1/chat/completions', model })),
    { key: routerKey, url: 'https://openrouter.ai/api/v1/chat/completions', model: 'openrouter/free', headers: { 'HTTP-Referer': 'https://powerx-gym.vercel.app', 'X-Title': 'PowerX Gym' } },
  ];

  for (const provider of providers) {
    if (!provider.key) continue;
    try {
      const result = await attempt(provider.url, provider.key, provider.model, messages, provider.headers);
      if (result.text) return Response.json({ ok: true, text: result.text });
      errors.push(result.error);
    } catch (error) {
      errors.push(`${provider.model}: ${error.name || 'network error'}`);
    }
  }
  console.error('AI providers failed:', errors.join(' | '));
  return Response.json({ ok: false, error: 'AI service is temporarily unavailable. Please try again shortly.' }, { status: 503 });
}
