'use client'
import { useState } from 'react'
import ResultCard from './ResultCard'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function BatchChecker({ onResult }) {
  const [text, setText]       = useState('')
  const [results, setResults] = useState([])
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [filter, setFilter]   = useState('semua')

  const check = async () => {
    const urls = text.split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
    if (!urls.length) return
    setLoading(true)
    setError('')
    setResults([])
    setSummary(null)
    try {
      const res = await fetch(`${API}/api/batch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls })
      })
      const data = await res.json()
      setResults(data.results || [])
      setSummary(data.summary)
      onResult?.()
    } catch (e) {
      setError('Gagal menghubungi server.')
    }
    setLoading(false)
  }

  const downloadTxt = (level, filename) => {
    const lines = results.filter(r => r.level === level).map(r => r.url)
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename
    a.click()
  }

  const filtered = filter === 'semua' ? results : results.filter(r => r.level === filter)

  return (
    <div className="space-y-6">

      {/* Input */}
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
        <label className="block text-xs text-zinc-500 tracking-widest mb-3 font-bold">
          DAFTAR URL (1 URL PER BARIS, MAKS 50)
        </label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          rows={8}
          placeholder={"https://situs1.com\nhttps://situs2.com\nhttps://situs3.net\n# baris komentar diabaikan"}
          className="w-full bg-zinc-800/60 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-zinc-500 transition-colors font-mono resize-none"
        />
        <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
          <span className="text-xs text-zinc-600">
            {text.split('\n').filter(l => l.trim() && !l.startsWith('#')).length} URL terdeteksi
          </span>
          <button onClick={check} disabled={loading || !text.trim()}
            className="px-6 py-2.5 bg-white text-black font-black text-sm rounded-lg hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all tracking-wide">
            {loading ? '⏳ MEMPROSES...' : '🚀 SCAN SEMUA'}
          </button>
        </div>
      </div>

      {error && <div className="bg-red-950/50 border border-red-800 rounded-xl p-4 text-red-400 text-sm">{error}</div>}

      {/* Summary */}
      {summary && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5">
          <h3 className="text-xs text-zinc-500 tracking-widest font-bold mb-4">RINGKASAN HASIL</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {[
              { label: 'JUDOL', value: summary.judol, color: 'text-red-400', level: 'judol' },
              { label: 'MENCURIGAKAN', value: summary.mencurigakan, color: 'text-yellow-400', level: 'mencurigakan' },
              { label: 'AMAN', value: summary.aman, color: 'text-green-400', level: 'aman' },
              { label: 'ERROR', value: summary.error, color: 'text-zinc-500', level: 'error' },
            ].map(s => (
              <div key={s.label} className="bg-zinc-800/60 rounded-lg p-3 text-center cursor-pointer hover:ring-1 ring-zinc-600 transition-all"
                onClick={() => setFilter(s.level)}>
                <p className="text-[10px] text-zinc-600 tracking-widest mb-1">{s.label}</p>
                <p className={`text-2xl font-black ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Download buttons */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => downloadTxt('judol', 'judol.txt')}
              className="text-xs px-3 py-1.5 bg-red-900/40 text-red-400 border border-red-700/40 rounded-lg hover:bg-red-900/60 transition-colors">
              ⬇️ judol.txt
            </button>
            <button onClick={() => downloadTxt('aman', 'aman.txt')}
              className="text-xs px-3 py-1.5 bg-green-900/40 text-green-400 border border-green-700/40 rounded-lg hover:bg-green-900/60 transition-colors">
              ⬇️ aman.txt
            </button>
            <button onClick={() => downloadTxt('mencurigakan', 'mencurigakan.txt')}
              className="text-xs px-3 py-1.5 bg-yellow-900/40 text-yellow-400 border border-yellow-700/40 rounded-lg hover:bg-yellow-900/60 transition-colors">
              ⬇️ mencurigakan.txt
            </button>
          </div>
        </div>
      )}

      {/* Filter & Results */}
      {results.length > 0 && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {['semua','judol','mencurigakan','aman','error'].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-bold transition-all capitalize
                  ${filter === f ? 'bg-white text-black border-white' : 'bg-transparent text-zinc-500 border-zinc-700 hover:border-zinc-500'}`}>
                {f} {f !== 'semua' && `(${results.filter(r => r.level === f).length})`}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {filtered.map((r, i) => <ResultCard key={r.id || i} result={r} />)}
          </div>
        </div>
      )}
    </div>
  )
}
