import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, Linkedin, Download, ArrowRight } from 'lucide-react'
import './Contact.css'

export default function Contact() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="section-inner">
        <motion.div
          className="contact__wrapper"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Decorative top line */}
          <div className="contact__top-line" aria-hidden="true" />

          {/* Headline */}
          <div className="contact__headline">
            <p className="section-label">Get in Touch</p>
            <h2 className="contact__title font-display">
              Let's turn data<br />
              <span className="contact__title-gold">into decisions.</span>
            </h2>
            <p className="contact__subtitle">
              Open to conversations around finance, analytics, strategy, and business opportunities.
              Whether it's a full-time role, internship, or collaboration — I'd love to connect.
            </p>
          </div>

          {/* Contact details */}
          <div className="contact__details">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=lovishsehgal15@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__detail"
              id="contact-email"
              aria-label="Send email to Lovish Sehgal"
            >
              <div className="contact__detail-icon">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact__detail-label">Email</div>
                <div className="contact__detail-value">lovishsehgal15@gmail.com</div>
              </div>
              <ArrowRight size={16} className="contact__detail-arrow" />
            </a>

            <a
              href="tel:+919729782859"
              className="contact__detail"
              id="contact-phone"
              aria-label="Call Lovish Sehgal"
            >
              <div className="contact__detail-icon">
                <Phone size={20} />
              </div>
              <div>
                <div className="contact__detail-label">Mobile</div>
                <div className="contact__detail-value">+91-9729782859</div>
              </div>
              <ArrowRight size={16} className="contact__detail-arrow" />
            </a>

            <a
              href="https://www.linkedin.com/in/lovish-sehgal-/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__detail"
              id="contact-linkedin"
              aria-label="Lovish Sehgal on LinkedIn"
            >
              <div className="contact__detail-icon contact__detail-icon--blue">
                <Linkedin size={20} />
              </div>
              <div>
                <div className="contact__detail-label">LinkedIn</div>
                <div className="contact__detail-value">linkedin.com/in/lovish-sehgal-</div>
              </div>
              <ArrowRight size={16} className="contact__detail-arrow" />
            </a>
          </div>

          {/* CTAs */}
          <div className="contact__ctas">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=lovishsehgal15@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              id="contact-email-btn"
              aria-label="Email Lovish Sehgal"
            >
              <Mail size={16} />
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/lovish-sehgal-/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              id="contact-linkedin-btn"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
            <a
              href="/Lovish_Resume.pdf"
              download
              className="btn btn-ghost"
              id="contact-resume-btn"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
