import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import './NubiraGroupLanding.css'

import rikshoImg from './assets/images/riksho.png'
import zigzaImg from './assets/images/zigza.png'
import anga9Img from './assets/images/anga9.png'
import hogImg from './assets/images/hog.png'
import handshakeImg from './assets/images/handshake.png'
import nubiraGroupLogo from './assets/images/nubira-group-logo.png'
import nubiraGroupLogoWhite from './assets/images/nubira-group-logo-white.png'
import nubiraGroupIcon from './assets/images/nubira-group-icon.png'
import dusmintImg from './assets/images/dusmint.jpg'
import nubiraCreationImg from './assets/images/nubira-creation.jpg'

import hero1Factory from './assets/images/hero/hero_1_factory.jpg'
import hero2Qc from './assets/images/hero/hero_2_qc.jpg'
import hero3Handloom from './assets/images/hero/hero_3_handloom.jpg'
import hero4Craft from './assets/images/hero/hero_4_craft.jpg'
import hero5Delivery from './assets/images/hero/hero_5_delivery.jpg'
import hero6Auto from './assets/images/hero/hero_6_auto.jpg'
import hero7Retailer from './assets/images/hero/hero_7_retailer.jpg'
import hero8Community from './assets/images/hero/hero_8_community.jpg'

interface NubiraGroupLandingProps {
  onNavigateToContact?: () => void
}

type HeroPhotoItem = {
  id: string
  src: string
  alt: string
  top: string
  left: string
  width: string
  height: string
}

// 8 real Indian photography images cycling across 4 unique scattered/laid-out grid patterns
const HERO_STEPS: HeroPhotoItem[][] = [
  // Pattern 1: Tall Left, Small Top-Right, Medium Bottom-Right
  [
    { id: 'h1', src: hero1Factory, alt: 'Indian garment factory', top: '14%', left: '2%', width: '49%', height: '72%' },
    { id: 'h3', src: hero3Handloom, alt: 'Indian handloom weaving', top: '2%', left: '54%', width: '44%', height: '32%' },
    { id: 'h5', src: hero5Delivery, alt: 'Indian delivery partner', top: '40%', left: '54%', width: '44%', height: '56%' },
  ],
  // Pattern 2: Large Top-Left, Small Bottom-Center, Medium Mid-Right
  [
    { id: 'h3', src: hero3Handloom, alt: 'Indian handloom weaving', top: '2%', left: '0%', width: '52%', height: '58%' },
    { id: 'h5', src: hero5Delivery, alt: 'Indian delivery partner', top: '66%', left: '24%', width: '32%', height: '32%' },
    { id: 'h7', src: hero7Retailer, alt: 'Tier-2 city retailer', top: '24%', left: '56%', width: '44%', height: '48%' },
  ],
  // Pattern 3: Large Tall Top-Left, Landscape Bottom-Left, Tall Portrait Right
  [
    { id: 'h5', src: hero5Delivery, alt: 'Indian delivery partner', top: '0%', left: '0%', width: '54%', height: '64%' },
    { id: 'h7', src: hero7Retailer, alt: 'Tier-2 city retailer', top: '70%', left: '22%', width: '34%', height: '30%' },
    { id: 'h2', src: hero2Qc, alt: 'Apparel quality control', top: '20%', left: '58%', width: '42%', height: '64%' },
  ],
  // Pattern 4: Wide Top-Right, Tall Bottom-Left, Compact Mid-Right
  [
    { id: 'h7', src: hero7Retailer, alt: 'Tier-2 city retailer', top: '0%', left: '32%', width: '66%', height: '42%' },
    { id: 'h2', src: hero2Qc, alt: 'Apparel quality control', top: '26%', left: '0%', width: '44%', height: '70%' },
    { id: 'h4', src: hero4Craft, alt: 'Traditional block printing', top: '48%', left: '48%', width: '50%', height: '44%' },
  ],
  // Pattern 1 (next trio)
  [
    { id: 'h2', src: hero2Qc, alt: 'Apparel quality control', top: '14%', left: '2%', width: '49%', height: '72%' },
    { id: 'h4', src: hero4Craft, alt: 'Traditional block printing', top: '2%', left: '54%', width: '44%', height: '32%' },
    { id: 'h6', src: hero6Auto, alt: 'Indian urban mobility', top: '40%', left: '54%', width: '44%', height: '56%' },
  ],
  // Pattern 2 (next trio)
  [
    { id: 'h4', src: hero4Craft, alt: 'Traditional block printing', top: '2%', left: '0%', width: '52%', height: '58%' },
    { id: 'h6', src: hero6Auto, alt: 'Indian urban mobility', top: '66%', left: '24%', width: '32%', height: '32%' },
    { id: 'h8', src: hero8Community, alt: 'Smiling people in Tier-2 city', top: '24%', left: '56%', width: '44%', height: '48%' },
  ],
  // Pattern 3 (next trio)
  [
    { id: 'h6', src: hero6Auto, alt: 'Indian urban mobility', top: '0%', left: '0%', width: '54%', height: '64%' },
    { id: 'h8', src: hero8Community, alt: 'Smiling people in Tier-2 city', top: '70%', left: '22%', width: '34%', height: '30%' },
    { id: 'h1', src: hero1Factory, alt: 'Indian garment factory', top: '20%', left: '58%', width: '42%', height: '64%' },
  ],
  // Pattern 4 (next trio)
  [
    { id: 'h8', src: hero8Community, alt: 'Smiling people in Tier-2 city', top: '0%', left: '32%', width: '66%', height: '42%' },
    { id: 'h1', src: hero1Factory, alt: 'Indian garment factory', top: '26%', left: '0%', width: '44%', height: '70%' },
    { id: 'h3', src: hero3Handloom, alt: 'Indian handloom weaving', top: '48%', left: '48%', width: '50%', height: '44%' },
  ],
]

export default function NubiraGroupLanding({ onNavigateToContact }: NubiraGroupLandingProps) {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const [stepIndex, setStepIndex] = useState(0)
  const [showPreloader, setShowPreloader] = useState(true)
  const [preloaderExiting, setPreloaderExiting] = useState(false)
  const [showCookie, setShowCookie] = useState(() => {
    if (typeof window !== 'undefined') {
      return !localStorage.getItem('nubira_cookie_consent')
    }
    return true
  })

  const trackRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Parallax transforms for the hero collage
  const collageY1 = useTransform(scrollY, [0, 600], [0, -24])

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % HERO_STEPS.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const updateTrackButtons = () => {
    const el = trackRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 4)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    updateTrackButtons()
    window.addEventListener('resize', updateTrackButtons)
    return () => window.removeEventListener('resize', updateTrackButtons)
  }, [])

  const scrollTrack = (dir: 'left' | 'right') => {
    const el = trackRef.current
    if (!el) return
    const amount = 390
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' })
  }

  useEffect(() => {
    const exitTimer = setTimeout(() => setPreloaderExiting(true), 1550)
    const hideTimer = setTimeout(() => setShowPreloader(false), 2150)
    return () => {
      clearTimeout(exitTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 24)
    })
    return () => unsubscribe()
  }, [scrollY])

  const handleCookieChoice = (choice: 'accepted' | 'declined') => {
    localStorage.setItem('nubira_cookie_consent', choice)
    setShowCookie(false)
  }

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
      id: 'dusmint',
      name: 'Dusmint',
      tagline: 'Freshness & Essentials. Delivered.',
      description: 'Direct-to-consumer essentials built for speed, quality, and everyday reliability.',
      url: 'https://dusmint.com',
      image: dusmintImg,
      contain: true,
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
      id: 'anga9',
      name: 'Anga9',
      tagline: 'Connecting Businesses. Creating Opportunities.',
      description: 'Unified B2B marketplace connecting suppliers and retailers directly.',
      url: 'https://anga9.com',
      image: anga9Img,
      contain: false,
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

  const scrollToSection = (e: React.MouseEvent, id?: string) => {
    e.preventDefault()
    if (!id) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 76
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <div className="ng-page">
      {/* PRELOADER */}
      <AnimatePresence>
        {showPreloader && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: preloaderExiting ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: '#ffffff',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: preloaderExiting ? 'none' : 'auto',
            }}
          >
            <motion.div
              animate={
                preloaderExiting
                  ? { x: '-36vw', y: '-42vh', scale: 0.72, opacity: 0 }
                  : { x: 0, y: 0, scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              {/* Rotating N Icon -> slides left */}
              <motion.img
                src={nubiraGroupIcon}
                alt="Nubira Icon"
                initial={{ rotate: 0, x: 40, scale: 0.8, opacity: 0 }}
                animate={{ rotate: 360, x: 0, scale: 1, opacity: 1 }}
                transition={{
                  rotate: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                  x: { delay: 0.65, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.4 },
                  opacity: { duration: 0.3 },
                }}
                style={{
                  height: '52px',
                  width: 'auto',
                  objectFit: 'contain',
                  mixBlendMode: 'multiply',
                }}
              />

              {/* NUBIRA GROUP flying out to the right */}
              <motion.span
                initial={{ opacity: 0, x: -24, clipPath: 'inset(0% 100% 0% 0%)' }}
                animate={{ opacity: 1, x: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{
                  delay: 0.7,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '26px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#13214E',
                  whiteSpace: 'nowrap',
                }}
              >
                NUBIRA GROUP
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: HEADER & NAVBAR (Spark-style) */}
      <header className={`ng-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="ng-container ng-nav-inner">
          {/* Logo */}
          <a href="/" onClick={(e) => scrollToSection(e)} className="ng-logo">
            <img
              src={nubiraGroupLogo}
              alt="The Nubira Group"
              style={{ height: '44px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
            />
          </a>

          {/* Center Nav Links */}
          <nav className="ng-nav-links">
            <a href="/" onClick={(e) => scrollToSection(e)} className="ng-nav-link">Home</a>
            <div className="ng-nav-dropdown-wrap">
              <a href="#brands" onClick={(e) => scrollToSection(e, 'brands')} className="ng-nav-link">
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
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="ng-nav-link">About</a>
            <a href="#values" onClick={(e) => scrollToSection(e, 'values')} className="ng-nav-link">Values</a>
            <a href="#investors" onClick={(e) => scrollToSection(e, 'investors')} className="ng-nav-link">Investors</a>
          </nav>

          {/* Right Actions */}
          <div className="ng-nav-actions">
            <button
              type="button"
              onClick={() => {
                if (onNavigateToContact) {
                  onNavigateToContact()
                } else {
                  window.history.pushState({}, '', '/contact')
                  window.dispatchEvent(new PopStateEvent('popstate'))
                }
              }}
              className="ng-contact-btn"
              style={{ cursor: 'pointer' }}
            >
              <span>Contact</span>
            </button>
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
              Building platforms<br />
              for the real India,<br />
              every single day
            </h1>
            <p className="ng-hero-desc">
              Six independent businesses empowering local merchants, factory floors, daily commuters, and regional artisans across India’s growing towns.
            </p>
            <a href="#brands" onClick={(e) => scrollToSection(e, 'brands')} className="ng-btn-primary">
              <span>Explore Our Brands</span>
              <span>→</span>
            </a>

            {/* Eternal-style Scroll Cue */}
            <a href="#brands" onClick={(e) => scrollToSection(e, 'brands')} className="ng-scroll-cue" aria-label="Scroll to brands">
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

          {/* Right Column: 8-Image Scattered Collage (4 Unique Layouts, Smooth Glide + 4-Border Zoom) */}
          <motion.div className="ng-hero-collage-wrap" style={{ y: collageY1 }}>
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <AnimatePresence>
                {HERO_STEPS[stepIndex].map((item) => {
                  const targetPos = {
                    top: item.top,
                    left: item.left,
                    width: item.width,
                    height: item.height,
                  }
                  return (
                    <motion.div
                      key={item.id}
                      className="ng-free-slot"
                      initial={{
                        ...targetPos,
                        clipPath: 'inset(50% 50% 50% 50% round 16px)',
                      }}
                      animate={{
                        ...targetPos,
                        clipPath: 'inset(0% 0% 0% 0% round 16px)',
                      }}
                      exit={{
                        clipPath: 'inset(50% 50% 50% 50% round 16px)',
                      }}
                      transition={{
                        duration: 0.85,
                        ease: [0.76, 0, 0.24, 1],
                      }}
                    >
                      <div className="ng-collage-box">
                        <img src={item.src} alt={item.alt} className="ng-collage-img" />
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: PORTFOLIO OF BRANDS (Horizontal Scrollable Track) */}
      <section id="brands" className="ng-brands-section">
        <div className="ng-container">
          <motion.div
            className="ng-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2 className="ng-section-title">A diverse portfolio of growing companies</h2>
              <p className="ng-section-subtitle">
                Six independent platforms across mobility, commerce, manufacturing, and lifestyle — built for scale.
              </p>
              <div className="ng-accent-bar"></div>
            </div>

            <div className="ng-track-controls">
              <button
                type="button"
                className="ng-track-btn"
                onClick={() => scrollTrack('left')}
                disabled={!canScrollLeft}
                aria-label="Scroll brands left"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                type="button"
                className="ng-track-btn"
                onClick={() => scrollTrack('right')}
                disabled={!canScrollRight}
                aria-label="Scroll brands right"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </motion.div>

          <div
            ref={trackRef}
            className="ng-brands-track"
            onScroll={updateTrackButtons}
          >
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

      {/* SECTION 3: ABOUT */}
      <section id="about" className="ng-about-section">
        <div className="ng-container">
          <motion.div
            className="ng-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2 className="ng-section-title">Built to last, operated from the ground up</h2>
              <p className="ng-section-subtitle">
                A parent company uniting technology, manufacturing, and consumer brands under one disciplined operating standard.
              </p>
              <div className="ng-accent-bar"></div>
            </div>
          </motion.div>

          <div className="ng-about-grid">
            <motion.div
              className="ng-about-media"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={handshakeImg}
                alt="Nubira Technology & Human Connection"
                className="ng-about-img"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="ng-about-lead">
                <strong>The Nubira Group</strong> builds and operates independent companies across everyday commerce, urban mobility, factory intelligence, and artisanal craft, creating durable value for communities across India.
              </p>

              <div className="ng-about-cards">
                <div className="ng-about-card">
                  <div className="ng-about-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </div>
                  <h4 className="ng-about-card-title">Our Vision</h4>
                  <p className="ng-about-card-desc">
                    To be a trusted multi-brand group known for practical innovation and lasting everyday impact.
                  </p>
                </div>

                <div className="ng-about-card">
                  <div className="ng-about-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <circle cx="12" cy="12" r="6"/>
                      <circle cx="12" cy="12" r="2"/>
                    </svg>
                  </div>
                  <h4 className="ng-about-card-title">Our Mission</h4>
                  <p className="ng-about-card-desc">
                    To scale high-quality digital and consumer platforms through people, technology, and patience.
                  </p>
                </div>
              </div>

              <div className="ng-about-stats">
                <div>
                  <div className="ng-stat-num">06</div>
                  <div className="ng-stat-label">Active Brands</div>
                </div>
                <div>
                  <div className="ng-stat-num">04</div>
                  <div className="ng-stat-label">Core Sectors</div>
                </div>
                <div>
                  <div className="ng-stat-num">2019</div>
                  <div className="ng-stat-label">Founded</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: VALUES */}
      <section id="values" className="ng-values-section">
        <div className="ng-container">
          <motion.div
            className="ng-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2 className="ng-section-title">Different businesses. Shared values.</h2>
              <p className="ng-section-subtitle">
                Each brand operates with its own team and market focus, backed by a shared ecosystem built for sustainable growth.
              </p>
              <div className="ng-accent-bar"></div>
            </div>
          </motion.div>

          <div className="ng-values-grid">
            <motion.div
              className="ng-value-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0 }}
            >
              <div className="ng-value-top">
                <div className="ng-value-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    <line x1="8" y1="21" x2="16" y2="21"/>
                    <line x1="12" y1="17" x2="12" y2="21"/>
                  </svg>
                </div>
                <span className="ng-value-num">01</span>
              </div>
              <h4 className="ng-value-title">Technology for Real Markets</h4>
              <p className="ng-value-text">Building practical digital tools that solve everyday operational friction.</p>
            </motion.div>

            <motion.div
              className="ng-value-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="ng-value-top">
                <div className="ng-value-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="12" rx="2"/>
                    <line x1="2" y1="20" x2="22" y2="20"/>
                  </svg>
                </div>
                <span className="ng-value-num">02</span>
              </div>
              <h4 className="ng-value-title">Autonomous Execution</h4>
              <p className="ng-value-text">Independent teams with full ownership, speed, and accountability.</p>
            </motion.div>

            <motion.div
              className="ng-value-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <div className="ng-value-top">
                <div className="ng-value-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6v2h8v-2c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>
                    <line x1="9" y1="21" x2="15" y2="21"/>
                  </svg>
                </div>
                <span className="ng-value-num">03</span>
              </div>
              <h4 className="ng-value-title">Long-Term Compounding</h4>
              <p className="ng-value-text">Sustainable fundamentals prioritized over short-term vanity metrics.</p>
            </motion.div>

            <motion.div
              className="ng-value-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.24 }}
            >
              <div className="ng-value-top">
                <div className="ng-value-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span className="ng-value-num">04</span>
              </div>
              <h4 className="ng-value-title">People &amp; Communities</h4>
              <p className="ng-value-text">Empowering local merchants, drivers, artisans, and teams together.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INVESTORS */}
      <section id="investors" className="ng-investors-section">
        <div className="ng-container">
          <motion.div
            className="ng-section-header"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2 className="ng-section-title">Built for enduring, multi-decade value</h2>
              <p className="ng-section-subtitle">
                Disciplined capital allocation, shared operational infrastructure, and deep roots in India’s fastest-growing regional markets.
              </p>
              <div className="ng-accent-bar"></div>
            </div>
          </motion.div>

          <div className="ng-investors-grid">
            <motion.div
              className="ng-investor-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0 }}
            >
              <div className="ng-investor-eyebrow">01 · Governance</div>
              <h3 className="ng-investor-title">Capital Discipline</h3>
              <p className="ng-investor-desc">
                Every operating company is built on unit-level profitability, transparent reporting, and patient reinvestment.
              </p>
            </motion.div>

            <motion.div
              className="ng-investor-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="ng-investor-eyebrow">02 · Synergy</div>
              <h3 className="ng-investor-title">Shared Infrastructure</h3>
              <p className="ng-investor-desc">
                Our brands share engineering, supply-chain intelligence, and distribution networks across India’s heartland.
              </p>
            </motion.div>

            <motion.div
              className="ng-investor-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.16 }}
            >
              <div className="ng-investor-eyebrow">03 · Scale</div>
              <h3 className="ng-investor-title">Real-Economy Reach</h3>
              <p className="ng-investor-desc">
                Direct participation in high-frequency everyday sectors: B2B trade, apparel manufacturing, mobility, and craft.
              </p>
            </motion.div>
          </div>

          <div className="ng-investor-cta-bar">
            <span className="ng-investor-cta-text">
              Interested in partnering, investing, or requesting our group overview?
            </span>
            <a href="mailto:contact@nubiracreation.com" className="ng-btn-primary">
              <span>Investor Inquiries</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 6: FOOTER (Deep Navy #13214E) */}
      <div id="contact" className="ng-footer-wrap">
        <footer className="ng-footer">
          <div className="ng-container">
            <div className="ng-footer-top">
              {/* Left Column: White Logo + Tagline + Email Subscribe */}
              <div className="ng-footer-brand-col">
                <a href="/">
                  <img
                    src={nubiraGroupLogoWhite}
                    alt="The Nubira Group"
                    className="ng-footer-logo"
                  />
                </a>
                <p className="ng-footer-tagline">
                  Stay connected with The Nubira Group’s latest updates
                </p>
                <form
                  className="ng-footer-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                  }}
                >
                  <input
                    type="email"
                    placeholder="Email address"
                    aria-label="Email address"
                    className="ng-footer-input"
                    required
                  />
                  <button type="submit" className="ng-footer-submit">
                    Submit
                  </button>
                </form>
              </div>

              {/* Col 2: Our Brands */}
              <div className="ng-footer-col">
                <h4>Our Brands</h4>
                <ul>
                  <li><a href="https://riksho.com" target="_blank" rel="noopener noreferrer">Riksho</a></li>
                  <li><a href="https://zigza.in" target="_blank" rel="noopener noreferrer">Zigza</a></li>
                  <li><a href="https://dusmint.com" target="_blank" rel="noopener noreferrer">Dusmint</a></li>
                  <li><a href="https://gargisaha.com" target="_blank" rel="noopener noreferrer">House of Gargi</a></li>
                  <li><a href="https://anga9.com" target="_blank" rel="noopener noreferrer">Anga9</a></li>
                  <li><a href="/nubira-creation" target="_blank" rel="noopener noreferrer">Nubira Creation</a></li>
                </ul>
              </div>

              {/* Col 3: Group */}
              <div className="ng-footer-col">
                <h4>Group</h4>
                <ul>
                  <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About Us</a></li>
                  <li><a href="#values" onClick={(e) => scrollToSection(e, 'values')}>Shared Values</a></li>
                  <li><a href="#investors" onClick={(e) => scrollToSection(e, 'investors')}>Investors</a></li>
                  <li><a href="mailto:contact@nubiracreation.com">Contact Us</a></li>
                </ul>
              </div>

              {/* Col 4: Connect */}
              <div className="ng-footer-col">
                <h4>Connect</h4>
                <ul>
                  <li><a href="mailto:contact@nubiracreation.com">contact@nubiracreation.com</a></li>
                  <li><span>Kolkata, West Bengal</span></li>
                  <li><span>India</span></li>
                </ul>
              </div>
            </div>

            <div className="ng-footer-divider" />

            <div className="ng-footer-bottom">
              <span>© 2026 The Nubira Group. All rights reserved.</span>
              <span>Building everyday platforms for the real India.</span>
            </div>
          </div>
        </footer>
      </div>
      {/* COOKIE CONSENT BANNER (Bottom-Left) */}
      {showCookie && (
        <div className="ng-cookie-banner" role="dialog" aria-label="Cookie consent">
          <p className="ng-cookie-text">
            We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyse website traffic. By clicking &apos;Accept&apos;, you agree to our website&apos;s cookie use as described in our{' '}
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>Cookie Policy</a> and{' '}
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>Privacy Policy</a>. You can change your cookie settings at any time by clicking &ldquo;<button type="button" onClick={() => handleCookieChoice('accepted')}>Preferences</button>&rdquo;.
          </p>
          <div className="ng-cookie-actions">
            <button
              type="button"
              className="ng-cookie-btn-outline"
              onClick={() => handleCookieChoice('accepted')}
            >
              Preferences
            </button>
            <button
              type="button"
              className="ng-cookie-btn-solid"
              onClick={() => handleCookieChoice('declined')}
            >
              Decline
            </button>
            <button
              type="button"
              className="ng-cookie-btn-solid"
              onClick={() => handleCookieChoice('accepted')}
            >
              Accept
            </button>
          </div>
        </div>
      )}
      {/* MINIMAL CONTACT MODAL */}
      <AnimatePresence>
        {showContactModal && (
          <motion.div
            className="ng-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowContactModal(false)}
          >
            <motion.div
              className="ng-modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="ng-modal-close"
                aria-label="Close contact form"
                onClick={() => setShowContactModal(false)}
              >
                ✕
              </button>

              <h3 className="ng-modal-title">Get in touch</h3>
              <p className="ng-modal-sub">
                Select a company and send us your inquiry directly.
              </p>

              {contactSent ? (
                <div style={{ padding: '24px 0', textAlign: 'center' }}>
                  <p style={{ fontSize: '16px', fontWeight: 600, color: '#13214E', marginBottom: '8px' }}>
                    Your email client is ready.
                  </p>
                  <p style={{ fontSize: '14px', color: '#6B7280' }}>
                    Send the drafted message to contact@nubiracreation.com.
                  </p>
                </div>
              ) : (
                <form
                  className="ng-modal-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const subject = encodeURIComponent(`[${contactForm.company}] Inquiry from ${contactForm.name}`)
                    const body = encodeURIComponent(
                      `Company: ${contactForm.company}\nName: ${contactForm.name}\nPhone: ${contactForm.phone}\nEmail: ${contactForm.email}\n\nQuery:\n${contactForm.query}`
                    )
                    window.location.href = `mailto:contact@nubiracreation.com?subject=${subject}&body=${body}`
                    setContactSent(true)
                  }}
                >
                  <select
                    className="ng-field"
                    value={contactForm.company}
                    onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                    aria-label="Select company"
                  >
                    <option value="The Nubira Group">The Nubira Group</option>
                    <option value="Riksho">Riksho</option>
                    <option value="Zigza">Zigza</option>
                    <option value="Dusmint">Dusmint</option>
                    <option value="House of Gargi">House of Gargi</option>
                    <option value="Anga9">Anga9</option>
                    <option value="Nubira Creation">Nubira Creation</option>
                  </select>

                  <div className="ng-field-row">
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="ng-field"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone number"
                      className="ng-field"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                    />
                  </div>

                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    className="ng-field"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  />

                  <textarea
                    required
                    rows={4}
                    placeholder="Detailed query"
                    className="ng-field"
                    value={contactForm.query}
                    onChange={(e) => setContactForm({ ...contactForm, query: e.target.value })}
                  />

                  <button type="submit" className="ng-modal-submit">
                    Send
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
