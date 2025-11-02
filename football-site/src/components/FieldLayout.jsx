const FieldLayout = ({ homeLineup, awayLineup }) => {
  const gridTemplate = {
    gridTemplateColumns: 'repeat(20, minmax(0, 1fr))',
    gridTemplateRows: 'repeat(20, minmax(0, 1fr))',
  }

  const renderPlayer = (player, side) => {
    return (
      <div
        key={`${side}-${player.number}-${player.name}`}
        className="absolute flex flex-col items-center"
        style={{
          left: `${player.coordinates.x}%`,
          top: `${player.coordinates.y}%`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/10 text-sm font-semibold text-white">
          {player.number}
        </span>
        <span className="mt-1 whitespace-nowrap text-xs text-slate-200">{player.name}</span>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-pitch-dark to-pitch-light/70 p-6">
      <div className="aspect-[2/3] w-full rounded-3xl border-2 border-emerald-500/50 bg-pitch-light/10">
        <div
          className="relative h-full w-full overflow-hidden rounded-[22px] border border-emerald-300/30"
          style={gridTemplate}
        >
          <div className="absolute inset-x-[5%] top-[5%] h-[10%] rounded-full border border-emerald-300/50" />
          <div className="absolute inset-x-[5%] bottom-[5%] h-[10%] rounded-full border border-emerald-300/50" />
          <div className="absolute inset-y-[5%] left-[5%] w-[10%] rounded-full border border-emerald-300/50" />
          <div className="absolute inset-y-[5%] right-[5%] w-[10%] rounded-full border border-emerald-300/50" />
          <div className="absolute left-1/2 top-1/2 h-[12%] w-[12%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-300/50" />
          <div className="absolute inset-0" />

          {homeLineup.players.map((player) => renderPlayer(player, 'home'))}
          {awayLineup.players.map((player) => renderPlayer(player, 'away'))}

          <div className="absolute inset-x-[5%] top-[30%] h-[20%] border border-dashed border-emerald-400/40" />
          <div className="absolute inset-x-[5%] bottom-[30%] h-[20%] border border-dashed border-emerald-400/40" />
        </div>
      </div>
    </div>
  )
}

export default FieldLayout
