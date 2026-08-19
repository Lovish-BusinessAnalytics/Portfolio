import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin } from 'lucide-react'
import './Education.css'

const education = [
  {
    institution: 'Lovely Professional University',
    degree:      'Master of Business Administration',
    specialization: 'Business Analytics and Finance',
    grade:       'CGPA: 8.90',
    period:      'Aug 2025 – Present',
    location:    'Phagwara, Punjab',
    status:      'ongoing',
    color:       'gold',
  },
  {
    institution: 'Maharshi Dayanand University',
    degree:      'Bachelor of Commerce (Honours)',
    specialization: '',
    grade:       '74%',
    period:      'Aug 2022 – May 2025',
    location:    'Rohtak, Haryana',
    status:      'completed',
    color:       'blue',
  },
  {
    institution: 'Shiv Shakti Computer Education Centre',
    degree:      'Diploma in Computer Application (DCA)',
    specialization: '',
    grade:       'A+ Grade (90.66%)',
    period:      'Jun 2022 – Nov 2022',
    location:    'Rohtak, Haryana',
    status:      'completed',
    color:       'white',
  },
]

export default function Education() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="education" className="section education" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="edu__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Education</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            Academic <span style={{ color: 'var(--gold)' }}>Foundation</span>
          </h2>
        </motion.div>

        <div className="edu__timeline">
          <div className="edu__track" aria-hidden="true" />

          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              className="edu-card"
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Node */}
              <div className={`edu-card__node edu-card__node--${edu.color}`} aria-hidden="true">
                {edu.status === 'ongoing' && (
                  <div className="edu-card__node-pulse" />
                )}
              </div>

              <div className={`edu-card__inner card edu-card__inner--${edu.color}`}>
                <div className="edu-card__head">
                  <div>
                    <div className="edu-card__institution">{edu.institution}</div>
                    <div className="edu-card__degree font-display">{edu.degree}</div>
                    {edu.specialization && (
                      <div className="edu-card__specialization">{edu.specialization}</div>
                    )}
                  </div>
                  <div className="edu-card__aside">
                    <div className={`edu-card__grade edu-card__grade--${edu.color}`}>{edu.grade}</div>
                    <div className="edu-card__period">{edu.period}</div>
                    <div className="edu-card__location">
                      <MapPin size={11} /> {edu.location}
                    </div>
                    {edu.status === 'ongoing' && (
                      <span className="edu-card__status">Ongoing</span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
