const TimelineEvent = ({ icon, minute, player, teamLabel, tone }) => {
  return (
    <div className={`flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm ${tone}`}>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-sm font-semibold text-white">
        {icon}
      </div>
      <div className="flex flex-1 items-center justify-between text-slate-200">
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wide text-slate-400">{teamLabel}</p>
          <p className="text-sm font-semibold text-white">{player}</p>
        </div>
        <span className="text-sm font-semibold text-brand-blue">{minute}'</span>
      </div>
    </div>
  )
}

const EventTimeline = ({ events = {}, homeTeam, awayTeam }) => {
  const { goals = [], cards = [], substitutions = [] } = events

  if (!goals.length && !cards.length && !substitutions.length) {
    return null
  }

  return (
    <div className="space-y-4">
      {goals.length > 0 ? (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Goals</h3>
          {goals.map((event, index) => (
            <TimelineEvent
              key={`goal-${index}`}
              icon="⚽"
              minute={event.minute}
              player={event.player}
              teamLabel={event.team === 'home' ? homeTeam.name : awayTeam.name}
              tone="bg-emerald-500/5"
            />
          ))}
        </section>
      ) : null}

      {cards.length > 0 ? (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Discipline</h3>
          {cards.map((event, index) => (
            <TimelineEvent
              key={`card-${index}`}
              icon={event.type === 'red' ? '🟥' : '🟨'}
              minute={event.minute}
              player={event.player}
              teamLabel={event.team === 'home' ? homeTeam.name : awayTeam.name}
              tone="bg-amber-500/5"
            />
          ))}
        </section>
      ) : null}

      {substitutions.length > 0 ? (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Substitutions</h3>
          {substitutions.map((event, index) => (
            <TimelineEvent
              key={`sub-${index}`}
              icon="🔁"
              minute={event.minute}
              player={`${event.playerIn} ↔ ${event.playerOut}`}
              teamLabel={event.team === 'home' ? homeTeam.name : awayTeam.name}
              tone="bg-sky-500/5"
            />
          ))}
        </section>
      ) : null}
    </div>
  )
}

export default EventTimeline
