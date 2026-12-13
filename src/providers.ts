export type ProviderId = 'openai' | 'anthropic' | 'gemini' | 'groq' | 'openrouter' | 'deepseek' | 'mistral'
export type Provider = { id: ProviderId; name: string; model: string; placeholder: string; color: string }

export const providers: Provider[] = [
  { id: 'openai', name: 'OpenAI', model: 'gpt-4o-mini', placeholder: 'sk-...', color: '#74aa9c' },
  { id: 'anthropic', name: 'Anthropic', model: 'claude-3-5-haiku-latest', placeholder: 'sk-ant-...', color: '#d4a27f' },
  { id: 'gemini', name: 'Google Gemini', model: 'gemini-2.0-flash', placeholder: 'AIza...', color: '#8ab4f8' },
  { id: 'groq', name: 'Groq', model: 'llama-3.3-70b-versatile', placeholder: 'gsk_...', color: '#f55036' },
  { id: 'openrouter', name: 'OpenRouter', model: 'openai/gpt-4o-mini', placeholder: 'sk-or-...', color: '#8b8cf6' },
  { id: 'deepseek', name: 'DeepSeek', model: 'deepseek-chat', placeholder: 'sk-...', color: '#4d9de0' },
  { id: 'mistral', name: 'Mistral', model: 'mistral-small-latest', placeholder: '...', color: '#f2a65a' },
]

export type Message = { role: 'system' | 'user' | 'assistant'; content: string }

export async function askProvider(id: ProviderId, key: string, model: string, messages: Message[]): Promise<string> {
  const latest = messages[messages.length - 1]?.content ?? ''
  if (id === 'gemini') {
    const history = messages.filter(m => m.role !== 'system').map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))
    const system = messages.find(m => m.role === 'system')?.content
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}), contents: history, generationConfig: { temperature: 0.7 } }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error?.message || `Gemini API error (${res.status})`)
    return data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? '').join('') || 'No text response.'
  }

  const base: Record<Exclude<ProviderId, 'gemini'>, string> = {
    openai: 'https://api.openai.com/v1/chat/completions',
    anthropic: 'https://api.anthropic.com/v1/messages',
    groq: 'https://api.groq.com/openai/v1/chat/completions',
    openrouter: 'https://openrouter.ai/api/v1/chat/completions',
    deepseek: 'https://api.deepseek.com/chat/completions',
    mistral: 'https://api.mistral.ai/v1/chat/completions',
  }

  if (id === 'anthropic') {
    const system = messages.filter(m => m.role === 'system').map(m => m.content).join('\n')
    const res = await fetch(base.anthropic, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model, max_tokens: 2048, ...(system ? { system } : {}), messages: messages.filter(m => m.role !== 'system') }),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error?.message || `Anthropic API error (${res.status})`)
    return data.content?.map((p: { text?: string }) => p.text ?? '').join('') || 'No text response.'
  }

  const res = await fetch(base[id], {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, ...(id === 'openrouter' ? { 'HTTP-Referer': window.location.origin, 'X-Title': 'OmniChat' } : {}) },
    body: JSON.stringify({ model, messages, temperature: 0.7 }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error?.message || `${id} API error (${res.status})`)
  return data.choices?.[0]?.message?.content || 'No text response.'
}
