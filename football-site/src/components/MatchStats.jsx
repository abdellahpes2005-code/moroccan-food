const StatRow = ({ label, home, away }) => {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200 sm:px-6">
      <span className="w-24 text-left font-medium text-slate-400">{label}</span>
      <div className="flex flex-1 items-center gap-3">
        <span className="w-10 text-right font-semibold text-white">{home}</span>
        <div className="relative h-2 flex-1 rounded-full bg-slate-800">
          <div
            className="absolute inset-y-0 left-0 rounded-full bg-brand-blue/80"
            style={{ width: `${Math.max(10, (Number(home) / Math.max(Number(home), Number(away) || 1)) * 100)}%` }}
          />
        </div>
        <span className="w-10 text-left font-semibold text-white">{away}</span>
      </div>
    </div>
  )
}

const MatchStats = ({ stats }) => {
  if (!stats) return null

  return (
    <div className="space-y-3">
      <StatRow label="Possession" home={`${stats.possession.home}%`} away={`${stats.possession.away}%`} />
      <StatRow label="Shots" home={stats.shots.home} away={stats.shots.away} />
      <StatRow label="On Target" home={stats.shotsOnTarget.home} away={stats.shotsOnTarget.away} />
      <StatRow label="Corners" home={stats.corners.home} away={stats.corners.away} />
      <StatRow label="Fouls" home={stats.fouls.home} away={stats.fouls.away} />
    </div>
  )
}

export default MatchStats
