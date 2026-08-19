import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import './AnalyticsSection.css'

const stages = [
  { label: 'Data',     desc: 'Collect, clean, and engineer financial datasets',              num: '01' },
  { label: 'Analysis', desc: 'Apply statistical models, regression, and financial metrics', num: '02' },
  { label: 'Insight',  desc: 'Extract patterns, correlations, and actionable signals',       num: '03' },
  { label: 'Strategy', desc: 'Build investment theses and business recommendations',         num: '04' },
  { label: 'Decision', desc: 'Present data-driven decisions with confidence and clarity',   num: '05' },
]

export default function AnalyticsSection() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="section analytics" ref={ref}>
      <div className="section-inner">
        {/* Header */}
        <motion.div
          className="analytics__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">How I Think</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            From Raw Data to <span style={{ color: 'var(--gold)' }}>Strategic Decision</span>
          </h2>
          <p className="section-subtitle">
            Every analysis follows a deliberate pipeline — disciplined, rigorous, and outcome-focused.
          </p>
        </motion.div>

        {/* Pipeline */}
        <div className="analytics__pipeline">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.label}
              className="analytics__stage"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="analytics__stage-num">{stage.num}</div>
              <div className="analytics__stage-body">
                <div className="analytics__stage-label font-display">{stage.label}</div>
                <div className="analytics__stage-desc">{stage.desc}</div>
              </div>
              {i < stages.length - 1 && (
                <motion.div
                  className="analytics__arrow"
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
                  aria-hidden="true"
                >
                  <div className="analytics__arrow-line" />
                  <div className="analytics__arrow-head" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Decorative background numbers */}
        <div className="analytics__bg-numbers" aria-hidden="true">
          {['3.07×', '$32B', '17.76×', '8.90', '180K'].map(n => (
            <span key={n} className="analytics__bg-num">{n}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
