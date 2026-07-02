export default function ResultCard({ result }) {
  if (!result) return null

  const levelConfig = {
    judol:        { bg: 'bg-red-950/60',    border: 'border-red-500/40',    badge: 'bg-red-500',    text: 'text-red-400',    icon: '🚨', label: 'JUDOL' },
    mencurigakan: { bg: 'bg-yellow-950/60', border: 'border-yellow-500/40', badge: 'bg-yellow-500', text: 'text-yellow-400', icon: '⚠️', label: 'MENCURIGAKAN' },
    aman:         { bg: 'bg-green-950/60',  border: 'border-green-500/40',  badge: 'bg-green-500',  text: 'text-green-400',  icon: '✅', label: 'AMAN' },
    error:        { bg: 'bg-zinc-900',      border: 'border-zinc-700',      badge: 'bg-zinc-600',   text: 'text-zinc-400',   icon: '❓', label: 'ERROR' },
  }
  const cfg = levelConfig[result.level] || levelConfig.error

  return (
    <div className={`rounded-xl border ${cfg.bg} ${cfg.border} p-5 space-y-4`}>

      {/* Top row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-zinc-500 mb-1">URL</p>
          <p className="text-sm text-white break-all font-mono">{result.url}</p>
          {result.domain && <p className="text-xs text-zinc-600 mt-0.5">{result.domain}</p>}
        </div>
        <div className={`flex-shrink-0 px-4 py-2 rounded-lg ${cfg.badge} text-white font-black text-sm tracking-widest`}>
          {cfg.icon} {cfg.label}
        </div>
      </div>

      {result.error ? (
        <p className="text-red-400 text-sm">⚠️ {result.error}</p>
      ) : (
        <>
          {/* Score bar */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-zinc-500">JUDOL SCORE</span>
              <span className={`font-bold ${cfg.text}`}>{result.score}%</span>
            </div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all duration-700 ${
                result.score >= 50 ? 'bg-red-500' : result.score >= 25 ? 'bg-yellow-500' : 'bg-green-500'
              }`} style={{ width: `${result.score}%` }} />
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'ML PROMO', value: `${result.ml_promo_pct}%`, color: 'text-red-400' },
              { label: 'INFORMASI', value: `${result.informational_pct}%`, color: 'text-blue-400' },
              { label: 'LOGIN FORM', value: result.has_login_form ? 'ADA' : 'TIDAK', color: result.has_login_form ? 'text-red-400' : 'text-green-400' },
              { label: 'TRANS. CTA', value: result.trans_elements?.length || 0, color: 'text-yellow-400' },
            ].map(s => (
              <div key={s.label} className="bg-zinc-900/80 rounded-lg p-3 text-center">
                <p className="text-[10px] text-zinc-600 tracking-widest mb-1">{s.label}</p>
                <p className={`text-sm font-black ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Keywords */}
          {(result.kw_high?.length > 0 || result.kw_medium?.length > 0) && (
            <div className="space-y-2">
              {result.kw_high?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] text-red-500 font-bold mr-1">🔴 HIGH</span>
                  {result.kw_high.map(kw => (
                    <span key={kw} className="text-xs bg-red-900/40 text-red-300 border border-red-700/40 px-2 py-0.5 rounded">{kw}</span>
                  ))}
                </div>
              )}
              {result.kw_medium?.length > 0 && (
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] text-yellow-500 font-bold mr-1">🟡 MED</span>
                  {result.kw_medium.map(kw => (
                    <span key={kw} className="text-xs bg-yellow-900/40 text-yellow-300 border border-yellow-700/40 px-2 py-0.5 rounded">{kw}</span>
                  ))}
                </div>
              )}
            </div>
          )}

          {result.checked_at && (
            <p className="text-[11px] text-zinc-700">
              {new Date(result.checked_at).toLocaleString('id-ID')}
            </p>
          )}
        </>
      )}
    </div>
  )
}
