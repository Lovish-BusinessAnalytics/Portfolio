import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { TrendingUp, Database, Target, Lightbulb } from 'lucide-react'
import './About.css'

const pillars = [
  { icon: TrendingUp, label: 'Finance',    desc: 'Financial modeling, equity research, credit analysis, investment strategy', color: 'gold' },
  { icon: Database,   label: 'Data',       desc: 'Python, Power BI, SPSS, Tableau, SQL — turning raw data into insight',     color: 'blue' },
  { icon: Target,     label: 'Strategy',   desc: 'Case competition winner — strategic thinking backed by data-driven logic',   color: 'gold' },
  { icon: Lightbulb, label: 'Business',   desc: 'MBA-level understanding of markets, operations, and business intelligence', color: 'blue' },
]

export default function About() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="section-inner">
        {/* Header */}
        <motion.div
          className="about__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-label">About Me</p>
          <div className="gold-line" />
          <h2 className="section-title about__title font-display">
            Where Finance Meets<br />
            <span style={{ color: 'var(--gold)' }}>Data-Driven Thinking</span>
          </h2>
          <p className="section-subtitle about__desc">
            I'm an MBA student in Business Analytics &amp; Finance at Lovely Professional University,
            with hands-on experience in financial modeling, credit analysis, equity research,
            and business intelligence. I bridge analytical rigor with strategic clarity—
            turning complex financial data into decisions that matter.
          </p>
        </motion.div>

        {/* Pillar grid */}
        <div className="about__pillars">
          {pillars.map((p, i) => (
            <motion.div
              key={p.label}
              className={`about__pillar about__pillar--${p.color}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, scale: 1.02 }}
            >
              <div className="about__pillar-icon">
                <p.icon size={20} />
              </div>
              <h3 className="about__pillar-label font-display">{p.label}</h3>
              <p className="about__pillar-desc">{p.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Intersection visual */}
        <motion.div
          className="about__venn"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          aria-hidden="true"
        >
          <div className="about__venn-inner">
            <div className="about__venn-circle about__venn-circle--1">Finance</div>
            <div className="about__venn-circle about__venn-circle--2">Analytics</div>
            <div className="about__venn-circle about__venn-circle--3">Strategy</div>
            <div className="about__venn-center">
              <span>Impact</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
