import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowUp, Check, ChevronDown, Copy, KeyRound, Layers3, Plus, Settings2, Sparkles, X } from 'lucide-react'
import { askProvider, providers, type Message, type ProviderId } from './providers'

type Answer = { id: ProviderId; model: string; status: 'loading' | 'done' | 'error'; text: string; elapsed?: number }
type ChatMessage = { role: 'user' | 'assistant'; content: string }

const KEY = 'omnichat_api_keys_v1'
const MODEL = 'omnichat_models_v1'

export default function App() {
  const [keys, setKeys] = useState<Record<string, string>>(() => JSON.parse(localStorage.getItem(KEY) || '{}'))
  const [models, setModels] = useState<Record<string, string>>(() => JSON.parse(localStorage.getItem(MODEL) || '{}'))
  const [selected, setSelected] = useState<ProviderId[]>(['openai', 'gemini'])
  const [prompt, setPrompt] = useState('')
  const [systemPrompt, setSystemPrompt] = useState('You are a helpful, clear, and accurate assistant.')
  const [history, setHistory] = useState<ChatMessage[]>([])
  const [answers, setAnswers] = useState<Answer[]>([])
  const [busy, setBusy] = useState(false)
  const [settings, setSettings] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(keys)) }, [keys])
  useEffect(() => { localStorage.setItem(MODEL, JSON.stringify(models)) }, [models])

  const connected = useMemo(() => providers.filter(p => !!keys[p.id]?.trim()), [keys])
  const ready = selected.filter(id => !!keys[id]?.trim())

  function toggle(id: ProviderId) {
    setSelected(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id])
  }

  async function send() {
    const text = prompt.trim()
    if (!text || busy) return
    if (!ready.length) { setSettings(true); return }
    const nextHistory = [...history, { role: 'user' as const, content: text }]
    setHistory(nextHistory)
    setPrompt('')
    setBusy(true)
    setAnswers(ready.map(id => ({ id, model: models[id] || providers.find(p => p.id === id)!.model, status: 'loading', text: '' })))
    const messages: Message[] = [{ role: 'system', content: systemPrompt }, ...nextHistory]
    await Promise.all(ready.map(async id => {
      const model = models[id] || providers.find(p => p.id === id)!.model
      const started = performance.now()
      try {
        const result = await askProvider(id, keys[id], model, messages)
        setAnswers(current => current.map(a => a.id === id ? { ...a, status: 'done', text: result, elapsed: Math.round(performance.now() - started) } : a))
      } catch (error) {
        setAnswers(current => current.map(a => a.id === id ? { ...a, status: 'error', text: error instanceof Error ? error.message : 'Request failed' } : a))
      }
    }))
    setBusy(false)
    setHistory(current => [...current, { role: 'assistant', content: '[Responses received from selected models]' }])
  }

  async function copy(text: string, id: string) {
    await navigator.clipboard.writeText(text)
    setCopied(id)
    window.setTimeout(() => setCopied(null), 1400)
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><Layers3 size={19} /></span><span>omni<span className="brand-light">chat</span></span></a>
      <button className="new-chat" onClick={() => { setHistory([]); setAnswers([]) }}><Plus size={17} /> New comparison</button>
      <div className="side-label">WORKSPACE</div>
      <div className="side-item active"><Activity size={16} /> Multi-model chat</div>
      <div className="side-item" onClick={() => setSettings(true)}><KeyRound size={16} /> API connections <span className="side-count">{connected.length}</span></div>
      <div className="sidebar-bottom">
        <div className="privacy-note"><div className="privacy-icon"><KeyRound size={15} /></div><div><strong>Your keys, your control</strong><span>Stored locally in this browser.</span></div></div>
        <button className="profile-button" onClick={() => setSettings(true)}><span className="avatar">V</span><span><b>My workspace</b><small>{connected.length} providers connected</small></span><Settings2 size={16} /></button>
      </div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Multi-model chat</b></div><button className="settings-button" onClick={() => setSettings(true)}><Settings2 size={16} /> Settings</button></header>
      <section className="content">
        <div className="hero"><div className="eyebrow"><Sparkles size={13} /> THE AI WORKSPACE</div><h1>One prompt. <span>Many perspectives.</span></h1><p>Bring your favourite models together and see how they think differently.</p></div>

        <div className="model-toolbar"><div><div className="section-kicker">YOUR MODELS <span>{selected.length} selected</span></div><div className="model-chips">{providers.map(p => <button key={p.id} className={selected.includes(p.id) ? 'model-chip chosen' : 'model-chip'} onClick={() => toggle(p.id)}><i style={{ background: p.color }} />{p.name}{keys[p.id] ? <Check size={12} className="chip-check" /> : null}</button>)}</div></div><button className="manage-link" onClick={() => setSettings(true)}>Manage keys <ChevronDown size={14} /></button></div>

        <div className="prompt-card"><div className="prompt-top"><span><span className="live-dot" /> PROMPT</span><button onClick={() => setSystemPrompt('You are a helpful, clear, and accurate assistant.')} title="Reset system instruction">Reset instructions</button></div><textarea value={prompt} onChange={e => setPrompt(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send() } }} placeholder="Ask anything. Compare ideas, solve a problem, or explore a topic..." /><div className="prompt-footer"><button className="instruction-toggle" onClick={() => document.getElementById('system-prompt')?.classList.toggle('visible')}><Settings2 size={14} /> System instructions</button><button className="send-button" disabled={!prompt.trim() || busy} onClick={() => void send()}>{busy ? 'Thinking…' : 'Ask models'} <ArrowUp size={16} /></button></div><textarea id="system-prompt" className="system-prompt" value={systemPrompt} onChange={e => setSystemPrompt(e.target.value)} /></div>

        {answers.length > 0 && <div className="results-heading"><div><div className="section-kicker">MODEL RESPONSES</div><h2>Your perspectives</h2></div><span>{answers.filter(a => a.status === 'done').length} / {answers.length} complete</span></div>}
        <div className="answer-grid">{answers.map(a => { const p = providers.find(x => x.id === a.id)!; return <article className="answer-card" key={a.id}><div className="answer-head"><div className="provider-avatar" style={{ color: p.color, borderColor: p.color + '55' }}>{p.name.slice(0, 1)}</div><div className="answer-title"><b>{p.name}</b><small>{a.model}</small></div><div className="answer-meta">{a.status === 'loading' ? <span className="thinking"><i /> Thinking</span> : a.status === 'error' ? <span className="error-label">Error</span> : <span>{(a.elapsed! / 1000).toFixed(1)}s</span>}</div><button className="icon-button" onClick={() => void copy(a.text, a.id)} disabled={!a.text}><Copy size={15} />{copied === a.id ? <Check size={13} /> : null}</button></div><div className="answer-body">{a.status === 'loading' ? <div className="skeleton"><i /><i /><i /></div> : a.text}</div></article> })}</div>
        {history.length === 0 && <div className="suggestions"><span>TRY ASKING</span>{['Explain quantum computing simply','Give me 3 creative startup ideas','What makes a great product design?'].map(s => <button key={s} onClick={() => setPrompt(s)}>{s} <ArrowUp size={13} /></button>)}</div>}
        <footer className="footer-note">OmniChat connects to providers using your own API keys. Usage is billed by each provider.</footer>
      </section>
    </main>

    {settings && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setSettings(false) }}><section className="settings-modal"><div className="modal-header"><div><div className="eyebrow"><KeyRound size={13} /> CONNECTIONS</div><h2>Connect your models</h2><p>Add API keys to enable a provider. Keys stay in this browser.</p></div><button className="icon-button" onClick={() => setSettings(false)}><X size={19} /></button></div><div className="provider-settings">{providers.map(p => <div className="provider-row" key={p.id}><div className="provider-avatar" style={{ color: p.color, borderColor: p.color + '55' }}>{p.name.slice(0, 1)}</div><div className="provider-fields"><div className="provider-name">{p.name}</div><input type="password" autoComplete="off" value={keys[p.id] || ''} placeholder={p.placeholder} onChange={e => setKeys(v => ({ ...v, [p.id]: e.target.value }))} /><input className="model-input" value={models[p.id] || p.model} onChange={e => setModels(v => ({ ...v, [p.id]: e.target.value }))} aria-label={p.name + ' model'} /></div><span className={keys[p.id] ? 'connected-tag' : 'disconnected-tag'}>{keys[p.id] ? 'Connected' : 'Not connected'}</span></div>)}</div><div className="modal-footer"><button className="clear-button" onClick={() => { setKeys({}); setModels({}) }}>Clear all keys</button><button className="send-button" onClick={() => setSettings(false)}>Save connections <Check size={15} /></button></div><p className="security-warning">Never add API keys on a shared or untrusted device. Browser storage is not encrypted.</p></section></div>}
  </div>
}
