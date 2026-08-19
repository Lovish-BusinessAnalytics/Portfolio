import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, CheckCircle } from 'lucide-react'
import './Certifications.css'

const certs = [
  { title: 'NISM-Series-VIII: Equity Derivatives Certification', org: 'NISM',             date: 'Jun 2026',  type: 'regulatory' },
  { title: 'Financial Modelling, Equity Research and Business Plan Analysis',             org: 'LPU',              date: 'Mar 2026',  type: 'finance' },
  { title: 'Applied Financial Modelling Using Excel and AI',      org: 'LPU',              date: 'Mar 2026',  type: 'finance' },
  { title: 'IBM Cognos Analytics V11.1.x Reporting Essentials',  org: 'IBM',              date: 'Feb 2026',  type: 'analytics' },
  { title: 'SEBI Investor Awareness Test Certification',         org: 'NISM',             date: 'Sep 2025',  type: 'regulatory' },
  { title: 'Tally Prime Certification',                          org: 'Alma World Limited', date: 'Mar 2023', type: 'tools' },
]

const typeColors = {
  regulatory: 'gold',
  finance:    'gold',
  analytics:  'blue',
  tools:      'white',
}

export default function Certifications() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="certifications" className="section certifications" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="certs__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Certifications</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            Credentials &amp; <span style={{ color: 'var(--gold)' }}>Qualifications</span>
          </h2>
        </motion.div>

        <div className="certs__grid">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              className={`cert-card cert-card--${typeColors[cert.type]}`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <div className="cert-card__icon">
                <Award size={18} />
              </div>
              <div className="cert-card__body">
                <div className="cert-card__title">{cert.title}</div>
                <div className="cert-card__meta">
                  <span className="cert-card__org">{cert.org}</span>
                  <span className="cert-card__date">{cert.date}</span>
                </div>
              </div>
              <CheckCircle size={16} className="cert-card__check" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
