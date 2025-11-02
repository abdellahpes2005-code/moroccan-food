import { motion } from 'framer-motion'
import PageIntro from '../components/PageIntro'

const values = [
  {
    title: 'Live-ready data architecture',
    description: 'Every component is structured to plug into professional feeds and API-driven match centres with minimal refactors.',
  },
  {
    title: 'Human-first storytelling',
    description: 'We combine stats, visuals, and micro-interactions to keep fans engaged across devices, from kick-off to full time.',
  },
  {
    title: 'Design that scales with clubs',
    description: 'Built on Tailwind CSS with modern React patterns for a maintainable, performance-first experience.',
  },
]

const About = () => {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="About"
        title="Crafted for analysts, storytellers, and super-fans."
        description="MatchCenter Football Hub is a next-gen visual layer for match intelligence, built to connect with live data sources while delivering a cinematic web experience."
      />

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08 },
            },
          }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="space-y-3 rounded-3xl border border-white/5 bg-slate-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-white">{value.title}</h3>
              <p className="text-sm text-slate-300">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 rounded-3xl border border-brand-blue/20 bg-brand-blue/5 p-8 text-sm text-slate-200"
        >
          <h3 className="text-base font-semibold uppercase tracking-wide text-brand-blue">Integrations Roadmap</h3>
          <p className="mt-3 text-sm text-slate-200">
            Ready to connect with live football APIs such as Opta, SportRadar, or API-Football. Our modular data layer and reusable components allow you to swap sample JSON for real-time feeds instantly.
          </p>
        </motion.div>
      </section>
    </div>
  )
}

export default About
