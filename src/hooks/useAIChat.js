import { useState, useCallback } from 'react';

const IS_PROD = import.meta.env.PROD;

const GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY;
const OR_KEY   = import.meta.env.VITE_OPENROUTER_API_KEY;

const OR_FREE_MODELS = [
  'deepseek/deepseek-r1-0528:free',
  'deepseek/deepseek-chat:free',
  'google/gemma-3-27b-it:free',
  'mistralai/mistral-7b-instruct:free',
];

async function tryOpenRouter(messages) {
  if (!OR_KEY || OR_KEY === 'sk-or-v1-your-key-here') return null;
  for (const model of OR_FREE_MODELS) {
    try {
      const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${OR_KEY}`,
          'Content-Type':  'application/json',
          'HTTP-Referer':  typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
          'X-Title':       'PowerX Gym',
        },
        body: JSON.stringify({ model, max_tokens: 1000, temperature: 0.7, messages }),
      });
      const d = await r.json();
      if (r.status === 429 || r.status === 404) { console.warn(`${model} rate limited/not found`); continue; }
      if (r.ok) return d.choices?.[0]?.message?.content || '';
      console.warn(`${model} error:`, d?.error?.message);
    } catch (e) { console.warn(`${model} network error:`, e); }
  }
  return null;
}

async function callDirect(messages) {
  if (GROQ_KEY && GROQ_KEY !== 'gsk_your-key-here') {
    try {
      const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${GROQ_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'llama-3.3-70b-versatile', max_tokens: 1000, temperature: 0.7, messages }),
      });
      const d = await r.json();
      if (r.ok) return { ok: true, text: d.choices?.[0]?.message?.content || '' };
      console.warn('Groq error:', d);
    } catch (e) { console.warn('Groq failed:', e); }
  }
  const text = await tryOpenRouter(messages);
  if (text !== null) return { ok: true, text };

  const hasKey = (GROQ_KEY && GROQ_KEY !== 'gsk_your-key-here') ||
                 (OR_KEY   && OR_KEY   !== 'sk-or-v1-your-key-here');
  return {
    ok: false,
    error: hasKey
      ? '❌ All free models are busy right now. Wait a few seconds and try again!'
      : '⚠️ Add VITE_OPENROUTER_API_KEY to .env — free at openrouter.ai',
  };
}

async function callProxy(messages) {
  try {
    const r = await fetch('/api/chat', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ messages }),
    });
    const d = await r.json();
    return d;
  } catch {
    return { ok: false, error: '❌ Network error. Please try again.' };
  }
}

export async function callAnyAI(messages) {
  return IS_PROD ? callProxy(messages) : callDirect(messages);
}

export function useAIChat(systemPrompt) {
  const [messages, setMessages] = useState([]);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);

  const sendMessage = useCallback(async (userText) => {
    const userMsg = { role: 'user', text: userText };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    setError(null);

    const result = await callAnyAI([
      { role: 'system', content: systemPrompt },
      ...[...messages, userMsg].map(m => ({
        role:    m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      })),
    ]);

    if (result.ok) setMessages(prev => [...prev, { role: 'model', text: result.text }]);
    else setError(result.error);
    setLoading(false);
  }, [messages, systemPrompt]);

  const reset = useCallback(() => { setMessages([]); setError(null); }, []);
  return { messages, loading, error, sendMessage, reset };
}