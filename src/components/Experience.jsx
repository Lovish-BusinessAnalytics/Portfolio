import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Calendar } from 'lucide-react'
import './Experience.css'

/* ─── Animated Counter ─────────────────────────────────── */
function Counter({ value, suffix = '', prefix = '', duration = 1800 }) {
  const ref      = useRef(null)
  const inView   = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const numericVal = parseFloat(String(value).replace(/[^0-9.]/g, ''))
    const start      = performance.now()
    const animate    = (now) => {
      const elapsed  = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased    = 1 - Math.pow(1 - progress, 3)
      setCount(+(numericVal * eased).toFixed(2))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [inView, value, duration])

  const display = Number.isInteger(parseFloat(String(value).replace(/[^0-9.]/g, '')))
    ? Math.floor(count).toLocaleString()
    : count.toFixed(2)

  return (
    <span ref={ref}>
      {prefix}{display}{suffix}
    </span>
  )
}

/* ─── Experience data ───────────────────────────────────── */
const experiences = [
  {
    company:    'Agile Capital',
    role:       'Management Trainee',
    location:   'Delhi',
    period:     'Apr 2026 – Jun 2026',
    color:      'gold',
    bullets: [
      'Acquired comprehensive knowledge of the BFSI sector, wealth management products, and financial markets to support client advisory and investment planning',
      'Analysed client portfolios and evaluated investment strategies based on financial objectives, risk appetite, and market conditions',
      'Performed tax computations including Income Tax, HRA, and Salary Structure Analysis, ensuring compliance with applicable tax regulations',
      'Researched market trends and developed portfolio-based marketing strategies to improve client acquisition and investment awareness',
      'Collaborated with senior advisors to assess clients\' financial requirements, prepare investment recommendations, and support portfolio management activities',
    ],
    skills: ['MS Excel', 'MS Word', 'Power BI'],
    metrics: null,
  },
  {
    company:    'UNLOX',
    role:       'Finance Intern',
    location:   'Bangalore',
    period:     'Sep 2025 – Dec 2025',
    subtitle:   'Financial Consulting Services',
    color:      'blue',
    bullets: [
      'Developed an integrated three-statement financial model (Income Statement, Balance Sheet, Cash Flow) in Excel to forecast revenue, operating costs, and cash flows for PepsiCo',
      'Analyzed the sustainability of a $32B debt portfolio, identifying a deleveraging trajectory from 3.07× to 2.12× Gross Debt/EBITDA, strengthening long-term solvency outlook',
      'Projected creditworthiness using advanced credit metrics, forecasting Interest Coverage Ratio improvement to 17.76×, indicating strong credit risk resilience',
      'Performed sensitivity and scenario analysis on key financial drivers (Revenue and COGS), projecting Net Income Growth to $9.1B aligned with a 65% Dividend Payout Policy',
      'Formulated and presented a data-driven "Overweight/Buy" investment recommendation, supported by $11.9B projected Operating Cash Flow and detailed credit approval analysis',
    ],
    skills: ['MS Excel', 'MS Word'],
    metrics: [
      { value: '32',    suffix: 'B',    prefix: '$',  label: 'Debt Portfolio Analyzed' },
      { value: '17.76', suffix: '×',    prefix: '',   label: 'Interest Coverage Ratio' },
      { value: '11.9',  suffix: 'B',    prefix: '$',  label: 'Projected Op. Cash Flow' },
      { value: '9.1',   suffix: 'B',    prefix: '$',  label: 'Projected Net Income' },
    ],
  },
]

export default function Experience() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="experience" className="section experience" ref={ref}>
      <div className="section-inner">
        {/* Header */}
        <motion.div
          className="experience__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Professional Experience</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            Where I've Made an <span style={{ color: 'var(--gold)' }}>Impact</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="experience__timeline">
          <div className="experience__timeline-track" aria-hidden="true" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              className={`exp-card exp-card--${exp.color}`}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Timeline node */}
              <div className={`exp-card__node exp-card__node--${exp.color}`} aria-hidden="true" />

              <div className="exp-card__inner card">
                {/* Header */}
                <div className="exp-card__head">
                  <div>
                    <div className="exp-card__company">{exp.company}</div>
                    {exp.subtitle && (
                      <div className="exp-card__subtitle">{exp.subtitle}</div>
                    )}
                    <div className="exp-card__role font-display">{exp.role}</div>
                  </div>
                  <div className="exp-card__meta">
                    <span className="exp-card__meta-item">
                      <MapPin size={12} /> {exp.location}
                    </span>
                    <span className="exp-card__meta-item">
                      <Calendar size={12} /> {exp.period}
                    </span>
                  </div>
                </div>

                {/* Metrics (UNLOX only) */}
                {exp.metrics && (
                  <div className="exp-card__metrics">
                    {exp.metrics.map(m => (
                      <div key={m.label} className="exp-metric">
                        <div className="exp-metric__value font-display">
                          <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                        </div>
                        <div className="exp-metric__label">{m.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bullets */}
                <ul className="exp-card__bullets">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="exp-card__bullet">{b}</li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="exp-card__skills">
                  <span className="exp-card__skills-label">Skills:</span>
                  {exp.skills.map(s => (
                    <span key={s} className={`badge ${exp.color === 'blue' ? 'badge-blue' : ''}`}>{s}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
