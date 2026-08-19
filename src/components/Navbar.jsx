import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import './Navbar.css'

const navItems = [
  { label: 'Home',            href: '#home' },
  { label: 'About',           href: '#about' },
  { label: 'Experience',      href: '#experience' },
  { label: 'Projects',        href: '#projects' },
  { label: 'Skills',          href: '#skills' },
  { label: 'Certifications',  href: '#certifications' },
  { label: 'Achievements',    href: '#achievements' },
  { label: 'Education',       href: '#education' },
  { label: 'Contact',         href: '#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [active,    setActive]    = useState('home')
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      // Active section detection
      const sections = navItems.map(n => n.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar__inner">
          {/* Logo */}
          <button className="navbar__logo" onClick={() => scrollTo('#home')}>
            <span className="navbar__logo-name">LS</span>
            <div className="navbar__logo-divider" />
            <span className="navbar__logo-title">Finance × Analytics</span>
          </button>

          {/* Desktop nav */}
          <ul className="navbar__links">
            {navItems.map(item => (
              <li key={item.href}>
                <button
                  className={`navbar__link ${active === item.href.slice(1) ? 'navbar__link--active' : ''}`}
                  onClick={() => scrollTo(item.href)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <a
            href="/Lovish_Resume.pdf"
            download
            className="btn btn-primary navbar__cta"
            aria-label="Download Resume"
          >
            <Download size={14} />
            Resume
          </a>

          {/* Mobile hamburger */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="mobile-menu__links">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <button
                    className={`mobile-menu__link ${active === item.href.slice(1) ? 'mobile-menu__link--active' : ''}`}
                    onClick={() => scrollTo(item.href)}
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <a href="/Lovish_Resume.pdf" download className="btn btn-primary mobile-menu__cta">
              <Download size={14} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
