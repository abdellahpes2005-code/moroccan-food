import { motion } from 'framer-motion'

const socialLinks = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Twitter', href: 'https://x.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
]

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-sm text-slate-400"
        >
          © {new Date().getFullYear()} MatchCenter Football Hub. All rights reserved.
        </motion.p>
        <div className="flex gap-6 text-sm text-slate-400">
          {socialLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.05, color: '#0ea5e9' }}
              whileTap={{ scale: 0.97 }}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </motion.a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
