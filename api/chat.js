// Vercel Edge Function — keeps API keys server-side
// Deploy: Vercel > Project Settings > Environment Variables mein add karo:
//   GROQ_API_KEY = gsk_...
//   OPENROUTER_API_KEY = sk-or-v1-...

export const config = { runtime: 'edge' };

const GROQ_KEY = process.env.GROQ_API_KEY;
const OR_KEY   = process.env.OPENROUTER_API_KEY;

const OR_FREE_MODELS = [
  'deepseek/deepseek-r1-0528:free',
  'deepseek/deepseek-chat:free',
  'google/gemma-3-27b-it:free',
  'mistralai/mistral-7b-instruct:free',
];

async function tryOpenRouter(messages) {
  if (!OR_KEY) return null;
  for (const model of OR_FREE_MODELS) {
    try {
      const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OR_KEY}`,
          'Content-Type':  'application/json',
          'HTTP-Referer':  'https://powerxgym.vercel.app',
          'X-Title':       'PowerX Gym',
        },
        body: JSON.stringify({ model, max_tokens: 1000, temperature: 0.7, messages }),
      });
      const d = await r.json();
      if (r.status === 429 || r.status === 404) continue;
      if (r.ok) return d.choices?.[0]?.message?.content || '';
    } catch { continue; }
  }
  return null;
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin':  '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  const { messages } = await req.json();

  if (GROQ_KEY) {
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama-3.3-70b-versatile', max_tokens: 1000, temperature: 0.7, messages }),
      });
      const d = await r.json();
      if (r.ok) return Response.json({ ok: true, text: d.choices?.[0]?.message?.content || '' });
    } catch {}
  }

  const text = await tryOpenRouter(messages);
  if (text !== null) return Response.json({ ok: true, text });

  return Response.json({ ok: false, error: '❌ All AI models are busy. Try again in a few seconds!' }, { status: 503 });
}