import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Trophy, Star, Building2 } from 'lucide-react'
import './Achievements.css'

const achievements = [
  {
    rank:     '01',
    title:    'National Champion',
    event:    'BSmart Case Study Competition',
    subtitle: 'Ola Electric Workplace Issue',
    org:      'LPU',
    date:     'Nov 2025',
    place:    '1st Place — National Challenge',
    desc:     'Secured 1st Place in the national challenge by conducting deep-dive analysis and developing a comprehensive strategic recommendation to resolve a critical corporate workplace issue.',
    icon:     Trophy,
    color:    'gold',
  },
  {
    rank:     '02',
    title:    'Business Quiz Champion',
    event:    'Inter-College Business Quiz',
    subtitle: '',
    org:      'MDU',
    date:     'Sep 2024',
    place:    '1st Place — Inter-College',
    desc:     'Achieved 1st Place in Inter-College Business Quiz, showcasing strategic thinking, market awareness, and business acumen across diverse topics.',
    icon:     Star,
    color:    'blue',
  },
]

const extra = [
  {
    title: 'Bank of America Investment Banking Virtual Experience',
    org:   'Forage / LPU',
    date:  'Nov 2025',
    desc:  'Completed virtual investment banking program gaining exposure to IB workflows, financial analysis, and deal structuring.',
  },
  {
    title: 'Artificial Intelligence Concepts Workshop',
    org:   'LPU',
    date:  'Apr 2026',
    desc:  'Enhanced understanding of AI concepts through hands-on workshop participation and interactive learning sessions.',
  },
]

export default function Achievements() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="achievements" className="section achievements" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="ach__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Achievements</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            Competing at the <span style={{ color: 'var(--gold)' }}>Highest Level</span>
          </h2>
        </motion.div>

        {/* Main achievements */}
        <div className="ach__main">
          {achievements.map((a, i) => (
            <motion.div
              key={a.title}
              className={`ach-card ach-card--${a.color}`}
              initial={{ opacity: 0, scale: 0.96, y: 30 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Large rank number */}
              <div className="ach-card__rank">{a.rank}</div>

              <div className="ach-card__icon">
                <a.icon size={28} />
              </div>

              <div className={`ach-card__place`}>{a.place}</div>

              <h3 className="ach-card__title font-display">{a.title}</h3>
              <div className="ach-card__event">{a.event}</div>
              {a.subtitle && <div className="ach-card__subtitle">"{a.subtitle}"</div>}

              <p className="ach-card__desc">{a.desc}</p>

              <div className="ach-card__meta">
                <span className="ach-card__org"><Building2 size={12} /> {a.org}</span>
                <span className="ach-card__date">{a.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra-curricular */}
        <motion.div
          className="ach__extra"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h3 className="ach__extra-title">Extra-Curricular &amp; Learning</h3>
          <div className="ach__extra-grid">
            {extra.map((e, i) => (
              <div key={e.title} className="ach-extra-card">
                <div className="ach-extra-card__header">
                  <div className="ach-extra-card__title">{e.title}</div>
                  <div className="ach-extra-card__date">{e.date}</div>
                </div>
                <div className="ach-extra-card__org">{e.org}</div>
                <p className="ach-extra-card__desc">{e.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
