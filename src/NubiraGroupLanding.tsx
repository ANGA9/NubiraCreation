import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import './NubiraGroupLanding.css'

import rikshoImg from './assets/images/riksho.png'
import zigzaImg from './assets/images/zigza.png'
import anga9Img from './assets/images/anga9.png'
import hogImg from './assets/images/hog.png'
import handshakeImg from './assets/images/handshake.png'
import nubiraGroupLogo from './assets/images/nubira-group-logo.png'
import dusmintImg from './assets/images/dusmint.jpg'
import nubiraCreationImg from './assets/images/nubira-creation.jpg'

interface NubiraGroupLandingProps {
  onNavigateToCreation?: () => void
}

export default function NubiraGroupLanding({ onNavigateToCreation }: NubiraGroupLandingProps) {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })

  // Parallax transforms for the 3 hero collage boxes
  const collageY1 = useTransform(scrollY, [0, 600], [0, -28])
  const collageY2 = useTransform(scrollY, [0, 600], [0, 32])
  const collageY3 = useTransform(scrollY, [0, 600], [0, -16])

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 24)
    })
    return () => unsubscribe()
  }, [scrollY])

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  const handleHeroMouseLeave = () => {
    setMousePos({ x: -1000, y: -1000 })
  }
  const brands = [
    {
      id: 'riksho',
      name: 'Riksho',
      tagline: 'Moving People. Moving Possibilities.',
      description: 'Zero-commission rides, local transport, and parcel delivery in one platform.',
      url: 'https://riksho.com',
      image: rikshoImg,
      contain: false,
    },
    {
      id: 'zigza',
      name: 'Zigza',
      tagline: 'Smarter Inventory. Better Decisions.',
      description: 'AI-driven inventory and floor management for garment businesses.',
      url: 'https://zigza.in',
      image: zigzaImg,
      contain: false,
    },
    {
      id: 'anga9',
      name: 'Anga9',
      tagline: 'Connecting Businesses. Creating Opportunities.',
      description: 'Unified B2B marketplace connecting suppliers and retailers directly.',
      url: 'https://anga9.com',
      image: anga9Img,
      contain: false,
    },
    {
      id: 'house-of-gargi',
      name: 'House of Gargi',
      tagline: 'Crafted by Hand. Worn with Meaning.',
      description: 'Handcrafted sarees, kurtas, and artisanal pieces rooted in heritage.',
      url: 'https://gargisaha.com',
      image: hogImg,
      contain: false,
    },
    {
      id: 'dusmint',
      name: 'Dusmint',
      tagline: 'Freshness & Essentials. Delivered.',
      description: 'Direct-to-consumer essentials built for speed, quality, and everyday reliability.',
      url: 'https://dusmint.com',
      image: dusmintImg,
      contain: true,
    },
    {
      id: 'nubira-creation',
      name: 'Nubira Creation',
      tagline: 'Apparel Manufacturing at Scale.',
      description: 'End-to-end garment manufacturing from sampling to global logistics.',
      url: '/nubira-creation',
      image: nubiraCreationImg,
      contain: true,
    },
  ]

  const handleCreationClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (onNavigateToCreation) {
      onNavigateToCreation()
    } else {
      window.history.pushState({}, '', '/nubira-creation')
      window.dispatchEvent(new PopStateEvent('popstate'))
    }
  }

  return (
    <div className="ng-page">
      {/* SECTION 1: HEADER & NAVBAR (Spark-style) */}
      <header className={`ng-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="ng-container ng-nav-inner">
          {/* Logo */}
          <a href="/" className="ng-logo">
            <img
              src={nubiraGroupLogo}
              alt="The Nubira Group"
              style={{ height: '44px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
            />
          </a>

          {/* Center Nav Links */}
          <nav className="ng-nav-links">
            <a href="/" className="ng-nav-link">Home</a>
            <div className="ng-nav-dropdown-wrap">
              <a href="#brands" className="ng-nav-link">
                <span>Portfolio</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </a>
              <div className="ng-nav-dropdown">
                <a href="https://riksho.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Riksho</span>
                  <span>↗</span>
                </a>
                <a href="https://zigza.in" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Zigza</span>
                  <span>↗</span>
                </a>
                <a href="https://anga9.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Anga9</span>
                  <span>↗</span>
                </a>
                <a href="https://gargisaha.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>House of Gargi</span>
                  <span>↗</span>
                </a>
                <a href="https://dusmint.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Dusmint</span>
                  <span>↗</span>
                </a>
                <a href="/nubira-creation" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Nubira Creation</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
            <a href="#about" className="ng-nav-link">About</a>
            <a href="#values" className="ng-nav-link">Values</a>
            <a href="#about" className="ng-nav-link">Investors</a>
          </nav>

          {/* Right Actions */}
          <div className="ng-nav-actions">
            <a href="/nubira-creation" onClick={handleCreationClick} className="ng-btn-outline">
              Nubira Creation
            </a>
            <a href="#contact" className="ng-contact-btn">
              <span>Contact</span>
            </a>
          </div>
        </div>
      </header>

      {/* SECTION 1: HERO SECTION (Spark Split + Eternal Cursor Grid) */}
      <section
        className="ng-hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        {/* Minimal Grid Pattern */}
        <div className="ng-hero-grid-bg" />
        {/* Cursor-illuminated Grid Layer */}
        <div
          className="ng-hero-grid-glow"
          style={{
            WebkitMaskImage: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
            maskImage: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
          }}
        />

        <div className="ng-container ng-hero-inner">
          {/* Left Column: Editorial Headline + CTA */}
          <motion.div
            className="ng-hero-left"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="ng-hero-title">
              Next-generation<br />
              platforms built<br />
              by Nubira
            </h1>
            <p className="ng-hero-desc">
              One group, multiple possibilities — building technology-led brands for a smarter, connected future.
            </p>
            <a href="#brands" className="ng-btn-primary">
              <span>Explore Our Brands</span>
              <span>→</span>
            </a>

            {/* Eternal-style Scroll Cue */}
            <a href="#brands" className="ng-scroll-cue" aria-label="Scroll to brands">
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </motion.svg>
            </a>
          </motion.div>

          {/* Right Column: 3-Card Asymmetric Collage (Empty Placeholder Boxes) */}
          <div className="ng-hero-collage">
            <div className="ng-collage-col-left">
              <motion.div
                className="ng-collage-box ng-collage-box-main"
                style={{ y: collageY1 }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ y: -4 }}
              >
                <span className="ng-collage-label">Visual 01</span>
              </motion.div>

              <motion.div
                className="ng-collage-box ng-collage-box-small"
                style={{ y: collageY3 }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                whileHover={{ y: -4 }}
              >
                <span className="ng-collage-label">Visual 02</span>
              </motion.div>
            </div>

            <motion.div
              className="ng-collage-box ng-collage-box-tall"
              style={{ y: collageY2 }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              whileHover={{ y: -4 }}
            >
              <span className="ng-collage-label">Visual 03</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PORTFOLIO OF BRANDS (Horizontal Scrollable Track) */}
      <section id="brands" className="ng-brands-section">
        <div className="ng-container">
          <div className="ng-section-header">
            <h2 className="ng-section-title">A diverse portfolio of growing companies</h2>
            <p className="ng-section-subtitle">
              Six independent platforms across mobility, commerce, manufacturing, and lifestyle — built for scale.
            </p>
            <div className="ng-accent-bar"></div>
          </div>

          <div className="ng-brands-track">
            {brands.map((brand) => (
              <a
                key={brand.id}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ng-brand-card"
                title={`Visit ${brand.name}`}
              >
                <div className="ng-brand-banner">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className={brand.contain ? 'ng-brand-img-contain' : 'ng-brand-img'}
                  />
                </div>
                <div className="ng-brand-info">
                  <h4 className="ng-brand-tagline">{brand.tagline}</h4>
                  <p className="ng-brand-desc">{brand.description}</p>
                  <div className="ng-brand-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: VISION & MISSION */}
      <section id="about" className="ng-vision-section">
        <div className="ng-container">
          <div className="ng-vision-grid">
            {/* Left: Handshake Image provided by user */}
            <div className="ng-handshake-wrapper">
              <img
                src={handshakeImg}
                alt="Nubira Technology & Human Connection"
                className="ng-handshake-img"
              />
            </div>

            {/* Right: Vision & Mission Content */}
            <div className="ng-vision-content">
              <p className="ng-vision-lead">
                <strong>Nubira Group</strong> is a parent company that brings together multiple software and consumer-focused brands under one vision — to build sustainable, innovative businesses that create long-term value.
              </p>

              <div className="ng-vision-points">
                <div>
                  <div className="ng-point-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                      <circle cx="12" cy="2" r="3"/>
                    </svg>
                  </div>
                  <h4 className="ng-point-title">Our Vision</h4>
                  <p className="ng-point-desc">
                    To be a leading multi-brand technology group, known for innovation, trust and positive impact in everyday lives.
                  </p>
                </div>

                <div>
                  <div className="ng-point-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <circle cx="12" cy="12" r="6"/>
                      <circle cx="12" cy="12" r="2"/>
                    </svg>
                  </div>
                  <h4 className="ng-point-title">Our Mission</h4>
                  <p className="ng-point-desc">
                    To build and scale high-quality digital and consumer brands through technology, people and a long-term approach to growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SHARED VALUES */}
      <section id="values" className="ng-values-section">
        <div className="ng-container">
          <div className="ng-values-grid">
            <div className="ng-values-left">
              <h2 className="ng-values-title">
                Different<br />
                businesses.<br />
                Shared values.
              </h2>
              <p className="ng-values-desc">
                Each brand operates independently, with its own team, culture and market focus — while being part of a larger ecosystem that supports collaboration, innovation and sustainable growth.
              </p>
              <div className="ng-values-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

            <div className="ng-values-cards">
              {/* Value 1: Technology & Innovation */}
              <div className="ng-value-item">
                <div className="ng-value-icon-circle ng-icon-blue">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                </div>
                <h4 className="ng-value-title">Technology &amp; Innovation</h4>
                <p className="ng-value-text">Building digital products for real-world problems.</p>
              </div>

              {/* Value 2: Entrepreneurship & Agility */}
              <div className="ng-value-item">
                <div className="ng-value-icon-circle ng-icon-purple">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="12" rx="2"/>
                    <line x1="2" y1="20" x2="22" y2="20"/>
                  </svg>
                </div>
                <h4 className="ng-value-title">Entrepreneurship &amp; Agility</h4>
                <p className="ng-value-text">Independent teams. Fast execution.</p>
              </div>

              {/* Value 3: Long-term Thinking */}
              <div className="ng-value-item">
                <div className="ng-value-icon-circle ng-icon-green">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6v2h8v-2c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>
                    <line x1="9" y1="21" x2="15" y2="21"/>
                  </svg>
                </div>
                <h4 className="ng-value-title">Long-term Thinking</h4>
                <p className="ng-value-text">Sustainable growth beyond short-term gains.</p>
              </div>

              {/* Value 4: People & Communities */}
              <div className="ng-value-item">
                <div className="ng-value-icon-circle ng-icon-orange">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <h4 className="ng-value-title">People &amp; Communities</h4>
                <p className="ng-value-text">Empowering teams, users and local ecosystems.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: FOOTER */}
      <footer id="contact" className="ng-footer">
        <div className="ng-footer-banner">
          <div className="ng-container ng-footer-grid">
            {/* Col 1: Logo */}
            <div className="ng-footer-col">
              <a href="/" className="ng-logo">
                <svg width="34" height="34" viewBox="0 0 40 40" fill="none" className="ng-logo-n">
                  <path d="M8 32V8L26 32V8" stroke="#3154FE" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="ng-logo-text">
                  <span className="ng-logo-ubira">UBIRA</span>
                  <span className="ng-logo-group">GROUP</span>
                </div>
              </a>
            </div>

            {/* Col 2: Our Brands */}
            <div className="ng-footer-col">
              <h4>Our Brands</h4>
              <ul>
                <li><a href="https://riksho.com" target="_blank" rel="noopener noreferrer">Riksho</a></li>
                <li><a href="https://anga9.com" target="_blank" rel="noopener noreferrer">Anga9</a></li>
                <li><a href="https://zigza.in" target="_blank" rel="noopener noreferrer">Zigza</a></li>
                <li><a href="https://gargisaha.com" target="_blank" rel="noopener noreferrer">House of gargi</a></li>
                <li>
                  <a href="/nubira-creation" onClick={handleCreationClick} style={{ color: '#2563EB', fontWeight: 600 }}>
                    Nubira Creation →
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: About */}
            <div className="ng-footer-col">
              <h4>About</h4>
              <ul>
                <li><a href="#about">Culture</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#about">Impact</a></li>
                <li><a href="#about">Blog</a></li>
              </ul>
            </div>

            {/* Col 4: Get In Touch */}
            <div className="ng-footer-col">
              <h4>Get In Touch</h4>
              <ul>
                <li><a href="mailto:contact@nubiragroup.com">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="ng-footer-bottom">
          <div className="ng-container ng-footer-bottom-inner">
            <span>© 2025 Nubira Group. All rights reserved.</span>
            <span>Building innovative brands for a better tomorrow.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
