import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Skills.css'

const skillGroups = [
  {
    id:     'finance',
    label:  'Business & Finance',
    color:  'gold',
    skills: ['Financial Modeling', 'Equity Research', 'Statistical Analysis', 'Investment Analysis', 'Financial Markets', 'Credit Analysis'],
  },
  {
    id:     'analytics',
    label:  'Analytics & BI',
    color:  'blue',
    skills: ['Power BI', 'Tableau', 'IBM Cognos', 'Looker Studio', 'SPSS', 'SQL', 'Python'],
  },
  {
    id:     'tools',
    label:  'Business Tools',
    color:  'gold',
    skills: ['MS Excel', 'MS Word', 'MS PowerPoint', 'Tally Prime'],
  },
  {
    id:     'tech',
    label:  'Technical',
    color:  'blue',
    skills: ['HTML/DHTML', 'JavaScript', 'RDBMS'],
  },
  {
    id:     'power',
    label:  'Power Skills',
    color:  'white',
    skills: ['Analytical Thinking', 'Problem Solving', 'Time Management', 'Communication', 'Adaptability', 'Teamwork', 'Leadership'],
  },
]

export default function Skills() {
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true, margin: '-60px' })
  const [active, setActive] = useState('finance')

  const activeGroup = skillGroups.find(g => g.id === active)

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="skills__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Skills</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            Tools of the <span style={{ color: 'var(--gold)' }}>Trade</span>
          </h2>
          <p className="section-subtitle">
            A cross-functional toolkit spanning finance, analytics, and technology.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          className="skills__tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {skillGroups.map(g => (
            <button
              key={g.id}
              className={`skills__tab ${active === g.id ? `skills__tab--active skills__tab--${g.color}` : ''}`}
              onClick={() => setActive(g.id)}
              id={`skills-tab-${g.id}`}
            >
              {g.label}
            </button>
          ))}
        </motion.div>

        {/* Active skills display */}
        <motion.div
          key={active}
          className="skills__display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {activeGroup.skills.map((skill, i) => (
            <motion.div
              key={skill}
              className={`skill-chip skill-chip--${activeGroup.color}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>

        {/* All skills compact view */}
        <motion.div
          className="skills__all"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="skills__all-label">Full Skill Set</div>
          <div className="skills__all-list">
            {skillGroups.flatMap(g => g.skills).map((s, i) => (
              <motion.span
                key={s}
                className="skill-dot-chip"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.015 }}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
