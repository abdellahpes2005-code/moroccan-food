import { motion } from 'framer-motion'
import PageIntro from '../components/PageIntro'
import { standings } from '../data/sampleData'

const headers = ['Club', 'P', 'W', 'D', 'L', 'Pts']

const Standings = () => {
  return (
    <div className="pb-20">
      <PageIntro
        eyebrow="Table"
        title="Momentum and mastery in the league."
        description="Snapshot the state of the table with a dynamic view of form, points, and performance."
      />

      <section className="mx-auto mt-10 max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-white/5 bg-slate-900/60 shadow-card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-white/5 text-left text-sm">
              <thead className="bg-slate-900/80 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold text-slate-300">
                    #
                  </th>
                  {headers.map((header) => (
                    <th key={header} scope="col" className="px-6 py-4 font-semibold">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {standings.map((row, index) => (
                  <motion.tr
                    key={row.team}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="text-sm text-slate-200"
                  >
                    <td className="px-6 py-4 font-semibold text-white">{row.position}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-white">{row.team}</p>
                        <p className="text-xs text-slate-400">{standings[index - 1]?.points ? Math.abs(row.points - standings[index - 1].points) + ' pts behind' : 'Top of the table'}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{row.played}</td>
                    <td className="px-6 py-4 text-emerald-300">{row.won}</td>
                    <td className="px-6 py-4 text-amber-300">{row.drawn}</td>
                    <td className="px-6 py-4 text-rose-300">{row.lost}</td>
                    <td className="px-6 py-4 font-semibold text-brand-blue">{row.points}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Standings
