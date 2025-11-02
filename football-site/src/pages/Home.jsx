import MatchCard from '../components/MatchCard'
import PageIntro from '../components/PageIntro'
import { upcomingMatches } from '../data/sampleData'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Upcoming"
        title="Elite fixtures. One curated hub."
        description="Track the biggest fixtures across Europe with real-time readiness details, lineups, and stadium insights."
      />

      <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {upcomingMatches.map((match) => (
            <motion.div
              key={match.id}
              variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <MatchCard match={match} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  )
}

export default Home
