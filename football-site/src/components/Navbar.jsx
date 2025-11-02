import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/results', label: 'Results' },
  { to: '/standings', label: 'Standings' },
  { to: '/about', label: 'About' },
]

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/90 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2"
        >
          <div className="h-10 w-10 rounded-full bg-brand-blue/10 ring-1 ring-brand-blue/30" />
          <div>
            <span className="text-base font-medium text-slate-400">MatchCenter</span>
            <p className="text-lg font-semibold tracking-wide text-white">Football Hub</p>
          </div>
        </motion.div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative transition-colors duration-200 hover:text-white ${
                  isActive ? 'text-white' : ''
                }`
              }
            >
              {({ isActive }) => (
                <span className="px-1 py-1">
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-brand-blue"
                    />
                  ) : null}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="md:hidden">
          <span className="text-sm font-medium uppercase tracking-wide text-brand-blue">Menu</span>
        </div>
      </div>
    </header>
  )
}

export default Navbar
