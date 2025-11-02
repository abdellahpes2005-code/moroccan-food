import { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import EventTimeline from '../components/EventTimeline'
import FieldLayout from '../components/FieldLayout'
import MatchStats from '../components/MatchStats'
import PageIntro from '../components/PageIntro'
import { finishedMatches, getMatchById, matchDetails, upcomingMatches } from '../data/sampleData'

const MatchDetails = () => {
  const { matchId } = useParams()
  const match = useMemo(() => getMatchById(matchId), [matchId])
  const details = matchDetails[matchId]

  if (!match) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-4xl flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl font-semibold text-white">Match not found</h1>
        <p className="text-sm text-slate-300">This fixture may be archived or yet to be scheduled.</p>
        <Link to="/" className="rounded-full bg-brand-blue px-4 py-2 text-sm font-semibold text-white">
          Return Home
        </Link>
      </div>
    )
  }

  const isFinished = finishedMatches.some(({ id }) => id === match.id)

  return (
    <div className="pb-20">
      <PageIntro
        eyebrow={isFinished ? 'Full Time' : 'Preview'}
        title={`${match.homeTeam.name} vs ${match.awayTeam.name}`}
        description={`${match.competition} • ${new Date(match.date).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })} • ${match.stadium}`}
      />

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Match Centre</h2>
              <div className="mt-6 flex flex-col gap-6">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 text-center">
                  <TeamColumn team={match.homeTeam} label="Home" />
                  <div className="flex flex-col items-center gap-2 text-slate-300">
                    <span className="text-3xl font-semibold text-white">
                      {isFinished && match.scoreline ? match.scoreline : match.time}
                    </span>
                    <span className="text-xs uppercase tracking-wide text-brand-blue">
                      {isFinished ? 'Full Time' : 'Kick-off'}
                    </span>
                  </div>
                  <TeamColumn team={match.awayTeam} label="Away" align="end" />
                </div>

                <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
                  <InfoPill label="Referee" value={details?.referee ?? 'TBC'} />
                  <InfoPill label="Attendance" value={details?.attendance ? details.attendance.toLocaleString() : 'Projected'} />
                  <InfoPill label="Weather" value={details?.weather ?? 'Matchday forecast'} />
                </div>
              </div>
            </div>

            {details ? (
              <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Lineups & Formation</h2>
                <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                  <FieldLayout homeLineup={details.lineups.home} awayLineup={details.lineups.away} />
                  <div className="space-y-6">
                    <LineupList title={`${match.homeTeam.name} (${details.lineups.home.formation})`} lineup={details.lineups.home} />
                    <LineupList title={`${match.awayTeam.name} (${details.lineups.away.formation})`} lineup={details.lineups.away} />
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            {isFinished ? (
              <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Key Moments</h2>
                <div className="mt-6">
                  <EventTimeline events={match.events} homeTeam={match.homeTeam} awayTeam={match.awayTeam} />
                </div>
              </div>
            ) : null}

            {isFinished ? (
              <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Match Stats</h2>
                <div className="mt-6">
                  <MatchStats stats={match.stats} />
                </div>
              </div>
            ) : (
              <div className="rounded-3xl border border-brand-blue/20 bg-brand-blue/5 p-6 text-sm text-slate-200">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-blue">Preview</h2>
                <p className="mt-3 text-slate-200">
                  Tactical preview, form guides, and betting insights will be available once the live data feed is connected. Until then, explore lineups and stadium insights.
                </p>
              </div>
            )}

            <div className="rounded-3xl border border-white/5 bg-slate-900/60 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">More Fixtures</h2>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                {[...upcomingMatches, ...finishedMatches]
                  .filter((item) => item.id !== match.id)
                  .slice(0, 4)
                  .map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{item.homeTeam.shortName} vs {item.awayTeam.shortName}</p>
                        <p className="text-xs text-slate-400">{new Date(item.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
                      </div>
                      <Link to={`/matches/${item.id}`} className="text-xs font-semibold text-brand-blue">
                        View
                      </Link>
                    </motion.div>
                  ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

const TeamColumn = ({ team, label, align = 'start' }) => (
  <div className={`flex flex-col ${align === 'end' ? 'items-end text-right' : 'items-start text-left'} gap-3`}>
    <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
    <div className="flex items-center gap-3">
      {align === 'end' ? null : <TeamBadge color={team.primaryColor} />}
      <div>
        <p className="text-lg font-semibold text-white">{team.name}</p>
        <p className="text-xs text-slate-400">{team.shortName}</p>
      </div>
      {align === 'end' ? <TeamBadge color={team.primaryColor} /> : null}
    </div>
  </div>
)

const TeamBadge = ({ color }) => (
  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-semibold text-white" style={{ background: color }}>
    ⚽
  </span>
)

const InfoPill = ({ label, value }) => (
  <div className="flex flex-col rounded-2xl border border-white/5 bg-white/5 px-4 py-3">
    <span className="text-xs uppercase tracking-wide text-slate-400">{label}</span>
    <span className="mt-2 text-base font-semibold text-white">{value}</span>
  </div>
)

const LineupList = ({ title, lineup }) => (
  <div>
    <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">{title}</h3>
    <ul className="mt-4 space-y-3 text-sm text-slate-200">
      {lineup.players.map((player) => (
        <li key={player.number} className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/5 bg-white/10 text-xs font-semibold text-white">
            {player.number}
          </span>
          <div>
            <p className="font-medium text-white">{player.name}</p>
            <p className="text-xs uppercase tracking-wide text-slate-400">{player.role}</p>
          </div>
        </li>
      ))}
    </ul>
    <p className="mt-4 text-xs uppercase tracking-wide text-slate-400">Coach: {lineup.coach}</p>
  </div>
)

export default MatchDetails
