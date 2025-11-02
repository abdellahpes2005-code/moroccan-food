import { motion } from 'framer-motion'

const PageIntro = ({ eyebrow, title, description }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mx-auto max-w-5xl px-4 pb-8 pt-14 sm:px-6 sm:pb-10"
    >
      <div className="absolute inset-0 -z-10 bg-radial-glow opacity-80" />
      <p className="text-sm font-semibold uppercase tracking-[0.4em] text-brand-blue/80">
        {eyebrow}
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
        {description}
      </p>
    </motion.section>
  )
}

export default PageIntro
