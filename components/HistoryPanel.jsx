'use client'
import { useState, useEffect } from 'react'
import ResultCard from './ResultCard'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export default function HistoryPanel({ refresh }) {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchHistory = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API}/api/history`)
      const data = await res.json()
      setHistory(data.history || [])
    } catch (e) {}
    setLoading(false)
  }

  const clearHistory = async () => {
    await fetch(`${API}/api/history`, { method: 'DELETE' })
    setHistory([])
  }

  useEffect(() => { fetchHistory() }, [refresh])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs text-zinc-500 tracking-widest font-bold">
          RIWAYAT PENGECEKAN ({history.length})
        </h2>
        <div className="flex gap-2">
          <button onClick={fetchHistory} className="text-xs px-3 py-1.5 bg-zinc-800 text-zinc-400 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-colors">
            🔄 Refresh
          </button>
          {history.length > 0 && (
            <button onClick={clearHistory} className="text-xs px-3 py-1.5 bg-red-900/30 text-red-400 rounded-lg border border-red-800/40 hover:bg-red-900/50 transition-colors">
              🗑️ Hapus Semua
            </button>
          )}
        </div>
      </div>

      {loading && (
        <div className="text-center py-8 text-zinc-600">
          <div className="w-6 h-6 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Memuat riwayat...
        </div>
      )}

      {!loading && history.length === 0 && (
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-10 text-center text-zinc-600 text-sm">
          Belum ada riwayat pengecekan
        </div>
      )}

      <div className="space-y-3">
        {history.map((r, i) => <ResultCard key={r.id || i} result={r} />)}
      </div>
    </div>
  )
}
