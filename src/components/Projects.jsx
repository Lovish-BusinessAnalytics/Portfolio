import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'
import './Projects.css'

const projects = [
  {
    id:       'p1',
    title:    'Exploratory Data Analysis of Global Financial Markets',
    org:      'IBM',
    date:     'Apr 2026',
    category: 'Data Analytics',
    tags:     ['Python', 'IBM SPSS Modeler', 'MS Excel'],
    metrics:  ['180,000+ Records', 'Stocks · Commodities · Currencies · Crypto', '2000 – Present'],
    summary:  'Large-scale EDA across global financial asset classes using Python and IBM SPSS.',
    detail: {
      problem:  'Analyzing multi-asset financial market data at scale across 26 years to identify patterns, anomalies, and correlations.',
      approach: 'Engineered and optimized a large-scale financial dataset pipeline covering stocks, commodities, currencies, and cryptocurrencies from 2000 to present.',
      tools:    ['Python', 'IBM SPSS Modeler', 'MS Excel'],
      outcome:  'Processed 180,000+ records to extract actionable market insights across all major asset classes, demonstrating expertise in large-scale financial data analysis.',
    },
  },
  {
    id:       'p2',
    title:    'Fixed Deposit Investment Ready Reckoner',
    org:      'LPU',
    date:     'Feb 2026',
    category: 'Financial Modeling',
    tags:     ['MS Excel', 'Compound Interest Modeling'],
    metrics:  ['Interest Rates: 6%–12%', 'Tenures: 1–20 Years', 'Compound Interest'],
    summary:  'Excel-based FD reckoner evaluating maturity values across varying rates and tenures.',
    detail: {
      problem:  'Investors need a clear tool to evaluate Fixed Deposit maturity values across different interest rate scenarios and investment tenures.',
      approach: 'Built a comprehensive Excel model using compound interest formulas spanning interest rates from 6% to 12% across tenures of 1 to 20 years.',
      tools:    ['MS Excel'],
      outcome:  'Delivered a dynamic reckoner enabling investors to instantly evaluate FD maturity values under multiple scenarios, supporting better investment decision-making.',
    },
  },
  {
    id:       'p3',
    title:    'Atal Pension Yojana Financial Analysis',
    org:      'LPU',
    date:     'Mar 2026',
    category: 'Financial Analysis',
    tags:     ['MS Excel', 'Pension Modeling'],
    metrics:  ['Target Pension: ₹1,000–₹5,000/mo', 'Multi Age-Group Analysis', 'Government Scheme'],
    summary:  'Calculated monthly investment requirements across age groups for APY pension targets.',
    detail: {
      problem:  'Understanding the monthly contribution needed by individuals of different age groups to achieve target pension amounts under the Atal Pension Yojana scheme.',
      approach: 'Applied actuarial modeling in Excel to calculate investment requirements across different entry ages and pension targets from ₹1,000 to ₹5,000 per month.',
      tools:    ['MS Excel'],
      outcome:  'Produced a clear investment guide that maps entry age to required monthly contributions for each pension target tier under the government-backed APY scheme.',
    },
  },
  {
    id:       'p4',
    title:    'Regional Sales Dashboard',
    org:      'IBM',
    date:     'Feb 2026',
    category: 'Business Intelligence',
    tags:     ['IBM Cognos Analytics', 'Power BI', 'Tableau', 'Looker Studio'],
    metrics:  ['Regional Performance Tracking', 'Interactive Dashboard', 'Multi-Tool BI'],
    summary:  'Interactive regional sales dashboard for analyzing financial performance across geographies.',
    detail: {
      problem:  'Providing stakeholders with a unified, interactive view of regional financial performance across geographical segments.',
      approach: 'Developed an interactive "Regional Sales" dashboard using IBM Cognos Analytics, with cross-platform BI implementation across Power BI, Tableau, and Looker Studio.',
      tools:    ['IBM Cognos Analytics', 'MS Excel', 'Power BI', 'Tableau', 'Looker Studio'],
      outcome:  'Delivered a comprehensive multi-platform BI solution enabling drill-down analysis of regional financial performance with clear geographic segmentation.',
    },
  },
  {
    id:       'p5',
    title:    'Impact of Fertilizer Consumption on Agricultural Crop Production',
    org:      'LPU',
    date:     'Oct 2025',
    category: 'Statistical Analysis',
    tags:     ['Correlation', 'Regression', 'Forecasting', 'MS Excel'],
    metrics:  ['Positive Correlation Identified', 'Regression & Forecasting', 'Econometrics'],
    summary:  'Statistical analysis examining the relationship between fertilizer efficiency and crop yield.',
    detail: {
      problem:  'Quantifying the relationship between fertilizer consumption and crop productivity to support agricultural policy and planning decisions.',
      approach: 'Performed correlation, regression, and forecasting analysis to examine fertilizer efficiency. Applied econometric techniques to measure the strength and direction of the relationship.',
      tools:    ['MS Excel', 'MS Word'],
      outcome:  'Identified a statistically significant positive correlation between fertilizer use and crop yield, strengthening understanding of econometrics and agricultural productivity analysis.',
    },
  },
]

/* ─── Project Card ─────────────────────────────────────── */
function ProjectCard({ project, onOpen, inView, delay }) {
  const [hovered, setHovered] = useState(false)
  const [tilt,    setTilt]    = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const rect   = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top  + rect.height / 2
    setTilt({
      x: ((e.clientY - centerY) / (rect.height / 2)) * -5,
      y: ((e.clientX - centerX) / (rect.width  / 2)) *  5,
    })
  }

  const handleMouseLeave = () => {
    setHovered(false)
    setTilt({ x: 0, y: 0 })
  }

  return (
    <motion.div
      className="proj-card"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: hovered ? 'transform 0.1s' : 'transform 0.4s ease-out',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onOpen(project)}
      aria-label={`View details for ${project.title}`}
    >
      <div className="proj-card__top">
        <div className="proj-card__org-row">
          <span className="proj-card__org badge badge-white">{project.org}</span>
          <span className="proj-card__date">{project.date}</span>
        </div>
        <span className={`badge ${project.category === 'Financial Modeling' || project.category === 'Financial Analysis' ? '' : 'badge-blue'}`}>
          {project.category}
        </span>
      </div>

      <h3 className="proj-card__title font-display">{project.title}</h3>
      <p className="proj-card__summary">{project.summary}</p>

      <div className="proj-card__metrics">
        {project.metrics.map(m => (
          <span key={m} className="proj-card__metric">{m}</span>
        ))}
      </div>

      <div className="proj-card__footer">
        <div className="proj-card__tags">
          {project.tags.slice(0, 3).map(t => (
            <span key={t} className="proj-card__tag">{t}</span>
          ))}
        </div>
        <span className="proj-card__cta">
          View Details <ExternalLink size={12} />
        </span>
      </div>
    </motion.div>
  )
}

/* ─── Detail Modal ─────────────────────────────────────── */
function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="proj-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="proj-modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
          >
            <button className="proj-modal__close" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>

            <div className="proj-modal__org-row">
              <span className="badge badge-white">{project.org}</span>
              <span className="badge">{project.category}</span>
              <span className="proj-modal__date">{project.date}</span>
            </div>

            <h2 className="proj-modal__title font-display">{project.title}</h2>

            <div className="proj-modal__body">
              <div className="proj-modal__section">
                <h4>Problem</h4>
                <p>{project.detail.problem}</p>
              </div>
              <div className="proj-modal__section">
                <h4>Approach</h4>
                <p>{project.detail.approach}</p>
              </div>
              <div className="proj-modal__section">
                <h4>Tools & Technologies</h4>
                <div className="proj-modal__tools">
                  {project.detail.tools.map(t => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>
              </div>
              <div className="proj-modal__section">
                <h4>Outcome</h4>
                <p>{project.detail.outcome}</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

/* ─── Projects Section ──────────────────────────────────── */
export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="projects__header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">Projects</p>
          <div className="gold-line" />
          <h2 className="section-title font-display">
            Analytical Work <span style={{ color: 'var(--gold)' }}>in Practice</span>
          </h2>
          <p className="section-subtitle">
            From financial modeling to data engineering — real projects delivering real insight.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              onOpen={setSelected}
              inView={inView}
              delay={0.1 + i * 0.1}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
