'use client'
import { useState } from 'react'
import ResultCard from './ResultCard'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function SingleChecker({ onResult }) {
  const [url, setUrl]       = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')

  const check = async () => {
    if (!url.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await fetch(`${API}/api/check`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim() })
      })
      const data = await res.json()
      setResult(data)
      onResult?.()
    } catch (e) {
      setError('Gagal menghubungi server. Pastikan backend berjalan di port 8000.')
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6">
        <label className="block text-xs text-zinc-500 tracking-widest mb-3 font-bold">MASUKKAN URL</label>
        <div className="flex gap-3 flex-col sm:flex-row">
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && check()}
            placeholder="https://contoh-situs.com"
            className="flex-1 bg-zinc-800/60 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none focus:border-zinc-500 transition-colors font-mono"
          />
          <button onClick={check} disabled={loading || !url.trim()}
            className="px-6 py-3 bg-white text-black font-black text-sm rounded-lg hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all tracking-wide whitespace-nowrap">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                SCANNING...
              </span>
            ) : '🔍 CEK SEKARANG'}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-950/50 border border-red-800 rounded-xl p-4 text-red-400 text-sm">{error}</div>
      )}

      {loading && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 text-center">
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-zinc-500 text-sm">Menganalisis konten website...</p>
        </div>
      )}

      {result && !loading && <ResultCard result={result} />}
    </div>
  )
}
