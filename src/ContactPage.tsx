import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './NubiraGroupLanding.css'
import nubiraGroupLogo from './assets/images/nubira-group-logo.png'
import nubiraGroupLogoWhite from './assets/images/nubira-group-logo-white.png'
import contactVisualImg from './assets/images/contact_visual.jpg'

interface ContactPageProps {
  onNavigate: (path: string) => void
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [sent, setSent] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)
  const [form, setForm] = useState({
    company: 'The Nubira Group',
    name: '',
    email: '',
    phone: '',
    query: '',
  })

  const companies = [
    'The Nubira Group',
    'Riksho',
    'Zigza',
    'Dusmint',
    'House of Gargi',
    'Anga9',
    'Nubira Creation',
  ]

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault()
    onNavigate('/')
  }

  return (
    <div className="ng-page">
      {/* NAVBAR */}
      <header className="ng-navbar">
        <div className="ng-container ng-nav-inner">
          <a href="/" onClick={goHome} className="ng-logo">
            <img
              src={nubiraGroupLogo}
              alt="The Nubira Group"
              style={{ height: '44px', width: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }}
            />
          </a>

          <nav className="ng-nav-links">
            <a href="/" onClick={goHome} className="ng-nav-link">Home</a>
            <div className="ng-nav-dropdown-wrap">
              <a href="/" onClick={goHome} className="ng-nav-link">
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
                <a href="https://dusmint.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Dusmint</span>
                  <span>↗</span>
                </a>
                <a href="https://gargisaha.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>House of Gargi</span>
                  <span>↗</span>
                </a>
                <a href="https://anga9.com" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Anga9</span>
                  <span>↗</span>
                </a>
                <a href="/nubira-creation" target="_blank" rel="noopener noreferrer" className="ng-dropdown-item">
                  <span>Nubira Creation</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
            <a href="/" onClick={goHome} className="ng-nav-link">About</a>
            <a href="/" onClick={goHome} className="ng-nav-link">Values</a>
            <a href="/" onClick={goHome} className="ng-nav-link">Investors</a>
          </nav>

          <div className="ng-nav-actions">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="ng-contact-btn"
              style={{ cursor: 'pointer' }}
            >
              <span>Contact</span>
            </button>
          </div>
        </div>
      </header>

      {/* CONTACT PAGE BODY */}
      <main style={{ flex: 1, padding: '72px 0 96px' }}>
        <div className="ng-container">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 56px' }}
          >
            <h1
              style={{
                fontFamily: "'Newsreader', Georgia, serif",
                fontSize: 'clamp(38px, 4.5vw, 56px)',
                fontWeight: 400,
                color: '#1f242d',
                letterSpacing: '-0.02em',
                marginBottom: '14px',
                lineHeight: 1.08,
              }}
            >
              Get in touch with us
            </h1>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '18px',
                color: '#4B5563',
                lineHeight: 1.55,
              }}
            >
              Direct inquiries, partnerships, and support across our six operating companies.
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.35fr 0.85fr',
              gap: '40px',
              alignItems: 'start',
              maxWidth: '1200px',
              margin: '0 auto',
            }}
          >
            {/* Left: Big, Sharp-Edged Form Card (No Shadows) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                padding: '36px',
                boxShadow: 'none',
              }}
            >
              {sent ? (
                <div style={{ padding: '48px 16px', textAlign: 'center' }}>
                  <h3
                    style={{
                      fontFamily: "'Newsreader', Georgia, serif",
                      fontSize: '28px',
                      color: '#13214E',
                      marginBottom: '10px',
                    }}
                  >
                    Email drafted
                  </h3>
                  <p style={{ fontSize: '15px', color: '#4B5563', marginBottom: '24px' }}>
                    Your message for <strong>{form.company}</strong> is ready to send to{' '}
                    <strong>contact@nubiracreation.com</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="ng-btn-primary"
                    style={{ border: 'none', cursor: 'pointer' }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  className="ng-modal-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const subject = encodeURIComponent(`[${form.company}] Inquiry from ${form.name}`)
                    const body = encodeURIComponent(
                      `Company: ${form.company}\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nQuery:\n${form.query}`
                    )
                    window.location.href = `mailto:contact@nubiracreation.com?subject=${subject}&body=${body}`
                    setSent(true)
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#374151',
                        marginBottom: '6px',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M9 3v18" />
                      </svg>
                      SELECT COMPANY
                    </label>
                    <div style={{ position: 'relative' }}>
                      <button
                        type="button"
                        onClick={() => setCompanyOpen((prev) => !prev)}
                        className="ng-field"
                        style={{
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          paddingRight: '26px',
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                        aria-label="Select company"
                      >
                        <span>{form.company}</span>
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#374151"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          style={{
                            transform: companyOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                          }}
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </button>

                      {companyOpen && (
                        <div
                          style={{
                            position: 'absolute',
                            top: 'calc(100% + 4px)',
                            left: 0,
                            right: 0,
                            backgroundColor: '#ffffff',
                            border: '1px solid #d1d5db',
                            borderRadius: '4px',
                            zIndex: 40,
                            padding: '4px',
                          }}
                        >
                          {companies.map((c) => {
                            const active = form.company === c
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => {
                                  setForm({ ...form, company: c })
                                  setCompanyOpen(false)
                                }}
                                style={{
                                  width: '100%',
                                  textAlign: 'left',
                                  padding: '9px 12px',
                                  borderRadius: '3px',
                                  border: 'none',
                                  backgroundColor: active ? '#13214E' : 'transparent',
                                  color: active ? '#ffffff' : '#111827',
                                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                                  fontSize: '14.5px',
                                  fontWeight: active ? 600 : 400,
                                  cursor: 'pointer',
                                  display: 'block',
                                }}
                              >
                                {c}
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#374151',
                        marginBottom: '6px',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="ng-field"
                      style={{ borderRadius: '4px' }}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="ng-field-row">
                    <div>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: '#374151',
                          marginBottom: '6px',
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        YOUR EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Enter your email address"
                        className="ng-field"
                        style={{ borderRadius: '4px' }}
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: '#374151',
                          marginBottom: '6px',
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        PHONE NUMBER
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Enter your phone number"
                        className="ng-field"
                        style={{ borderRadius: '4px' }}
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#374151',
                        marginBottom: '6px',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      DETAILED QUERY
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Write your detailed query..."
                      className="ng-field"
                      style={{ borderRadius: '4px' }}
                      value={form.query}
                      onChange={(e) => setForm({ ...form, query: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="ng-modal-submit" style={{ borderRadius: '4px' }}>
                    Send
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right: Sharp Visual Frame matching form height */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              style={{
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1px solid #d1d5db',
                height: '520px',
                backgroundColor: '#f8fafc',
              }}
            >
              <img
                src={contactVisualImg}
                alt="The Nubira Group"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </motion.div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <div className="ng-footer-wrap">
        <footer className="ng-footer">
          <div className="ng-container">
            <div className="ng-footer-top">
              <div className="ng-footer-brand-col">
                <a href="/" onClick={goHome}>
                  <img
                    src={nubiraGroupLogoWhite}
                    alt="The Nubira Group"
                    className="ng-footer-logo"
                  />
                </a>
                <p className="ng-footer-tagline">
                  Stay connected with The Nubira Group’s latest updates
                </p>
              </div>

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

              <div className="ng-footer-col">
                <h4>Group</h4>
                <ul>
                  <li><a href="/" onClick={goHome}>Home</a></li>
                  <li><a href="mailto:contact@nubiracreation.com">Contact Us</a></li>
                </ul>
              </div>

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
    </div>
  )
}
