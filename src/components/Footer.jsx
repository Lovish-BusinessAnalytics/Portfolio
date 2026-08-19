import { Linkedin, Mail, Download } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Identity */}
        <div className="footer__identity">
          <div className="footer__name font-display">Lovish Sehgal</div>
          <div className="footer__title">MBA — Business Analytics &amp; Finance</div>
          <div className="footer__tagline">Finance × Analytics × Strategy</div>
        </div>

        {/* Links */}
        <div className="footer__links">
          <a
            href="https://www.linkedin.com/in/lovish-sehgal-/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
          <div className="footer__link-divider" />
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=lovishsehgal15@gmail.com" target="_blank" rel="noopener noreferrer" className="footer__link" aria-label="Email">
            <Mail size={16} />
            Email
          </a>
          <div className="footer__link-divider" />
          <a href="/Lovish_Resume.pdf" download className="footer__link" aria-label="Download Resume">
            <Download size={16} />
            Resume
          </a>
        </div>

        {/* Copyright */}
        <div className="footer__copy">
          © 2026 Lovish Sehgal. Crafted with precision.
        </div>
      </div>
    </footer>
  )
}
