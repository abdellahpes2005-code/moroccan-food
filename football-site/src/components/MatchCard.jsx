import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MatchCard = ({ match, variant = 'upcoming' }) => {
  const { id, competition, date, time, stadium, city, homeTeam, awayTeam, scoreline } = match

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="relative overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950/80 p-6 shadow-card"
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-brand-blue">
        <span>{competition}</span>
        <span>{new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
      </div>

      <div className="mt-6 grid gap-4">
        <div className="flex items-center justify-between text-sm text-slate-300">
          <span>{stadium}</span>
          {city ? <span>{city}</span> : null}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center">
          <TeamBlock team={homeTeam} />

          <div className="flex flex-col items-center justify-center text-sm text-slate-400">
            <span className="text-lg font-semibold text-white">
              {variant === 'finished' && scoreline ? scoreline : time}
            </span>
            <span>{variant === 'finished' ? 'Full Time' : 'Kick-off'}</span>
          </div>

          <TeamBlock team={awayTeam} align="end" />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-6 flex items-center justify-between text-xs text-slate-400"
      >
        <span>Match ID: {id}</span>
        <Link to={`/matches/${id}`} className="text-brand-blue hover:text-white">
          View Details
        </Link>
      </motion.div>
    </motion.div>
  )
}

const TeamBlock = ({ team, align = 'start' }) => {
  return (
    <div className={`flex flex-col ${align === 'start' ? 'items-start' : 'items-end'} gap-2 text-left`}> 
      <div
        className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1"
        style={{ borderLeft: align === 'start' ? `4px solid ${team.primaryColor}` : undefined, borderRight: align === 'end' ? `4px solid ${team.primaryColor}` : undefined }}
      >
        <span className="text-sm font-semibold text-white">{team.shortName}</span>
      </div>
      <p className="text-lg font-semibold text-white">{team.name}</p>
    </div>
  )
}

export default MatchCard
