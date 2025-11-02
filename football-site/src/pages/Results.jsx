import { motion } from 'framer-motion'
import EventTimeline from '../components/EventTimeline'
import MatchCard from '../components/MatchCard'
import MatchStats from '../components/MatchStats'
import PageIntro from '../components/PageIntro'
import { finishedMatches } from '../data/sampleData'

const Results = () => {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Results"
        title="Match narratives that matter."
        description="Stay on top of tactical shifts, decisive moments, and standout performers from every completed fixture."
      />

      <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10">
          {finishedMatches.map((match) => (
            <motion.article
              key={match.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <MatchCard match={match} variant="finished" />
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Key Moments</h3>
                  <EventTimeline events={match.events} homeTeam={match.homeTeam} awayTeam={match.awayTeam} />
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Match Stats</h3>
                  <MatchStats stats={match.stats} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Results
