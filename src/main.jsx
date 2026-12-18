import { StrictMode, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '@fontsource-variable/dm-sans'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource-variable/plus-jakarta-sans/wght-italic.css'
import { contact, navigation, services, testimonials } from './content'
import Icon from './Icon'
import HomeTour from './HomeTour'
import bannerOne from '../images/SldmplkVgH99L8QV8EpD-OU9Eq_x-wBRsJ0idEUphu5BBJeTDBCEPRh_lr5OtoFnHwrn5M0vpgnE6I3Lo3TRA2vhjO5dXc3HoZ0ua20ftihqUzQQuXL8tb3OvUe8OeBtGcpG5PCMJIK-CtFqT01uW6Jnb5tJF3DTnuljf9t5DctMpj6QZohMOHxNjd5tkZ4.jpg'
import bannerTwo from '../images/ca9wqP1GcBEXqCEr2QxWLepnyTWWpDsgXm1AYJ18SyK9C9_7e5l4hfEjg4rSkLB3IQiRN0G8s_1POs8m3WBhN41tUcpj4dK0eFWX6foHL4IlHQH9Q3SCxP2vZ0yk4dZpIaluNq_vu_40puFbqObFAj5V0o-lXWbLUtnqBXao9WzhMClxDF7dmcDfrXJyI7c.jpg'
import bannerThree from '../images/8YxvwoV6dLPN1z0vt8l90vs8Cp3xL0RntLF_TpLyNlrrLqUP4I1VdkJr9cyQ34AfZeZuzy2ORUHdLLvTrQcInSauCKkmqX-KflQhze4JySiJSqK3HeH_04e5rf1DT6qvBB8QSGNY4rKnxOZFwo4t85zKvkatFkmKuKt8YjAuGSMERy_jMbJgEbpl_89PNmT.jpg'
import bannerFour from '../images/3Yv0y3Hv3kLM2DnufsD0IvqEoCWV70FyRDSkH0kCrC-z9vKdThOUO0_Co5fFgaUPyOWujwAgNcRLm9yf04lg3a6hunSeSxbtPwYxrQGg2G-aOE6mszOQETuLGo4vkuCrdTomDUGbUnwdnQtk0sh9dsbSsOIq7ydq2i64tECrjTu4ncz5SjYAsUaUlrx0nE0.jpg'
import bannerFive from '../images/TZdnNwpW7IpnNfX4lTGfz_TarTQ8uRQ_BvIZeEmueUbADbXsNK6RvVaLfCRu_uZZQfDlqtiJjFTscpo9WVVlzH_cFpkQc7J2QtTPJvlnHTFa7nV_mHEdtKUelSCWJ_kAQTpoZOJCt5sRlG0fwZkhCyjPqPjsPDQdx1mLt8qexXk3-VuB-REixV04QlPny9d.jpg'
import bannerSix from '../images/XCYNTXiJQRYd9Sw4yJHbRj9dxqckOtOenNEyxPZj5Q56yi8mFqrh8YI5fIFFNnt0X2yWPQeVFISPBxZWpLUxWAzsjA79xwGcfwYXrEqPAiPF1BfCEKkoTzdrVrXfJTBntBMMrqInJueNp3w-wd1mp7me2D70D9t5XCpfvfEdsJT0YyloyCEH5DvS_X_ygLK6.jpg'
import mark from './assets/brand-mark.png'
import terrace from '../images/WhatsApp Image 2026-12-17 at 10.48.30 AM.jpeg'
import woodPhoto from './assets/wood.jpg'
import './styles.css'

gsap.registerPlugin(ScrollTrigger)

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="The Divine Interiors, home">
      <img src={mark} width="145" height="176" alt="" />
      <span>THE DIVINE<br />INTERIORS</span>
    </a>
  )
}

function Action({ href, children, variant = '', icon = 'upRight' }) {
  return (
    <a className={`action ${variant}`} href={href}>
      {children}<span className="action-icon"><Icon name={icon} size={16} /></span>
    </a>
  )
}

function Eyebrow({ children, extra = '' }) {
  return <span className={`eyebrow ${extra}`}>{children}</span>
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!event.target.closest('.site-header') || event.target.closest('.brand')) setOpen(false)
    }
    document.addEventListener('click', dismiss)
    return () => document.removeEventListener('click', dismiss)
  }, [open])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)')
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function handleKey(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  function visit(event) {
    setOpen(false)
    // Focus the visible target before the clicked mobile link leaves the tab order.
    if (open) document.getElementById(event.currentTarget.hash.slice(1))?.focus({ preventScroll: true })
  }

  return (
    <header className={`site-header${scrolled || open ? " is-solid" : ""}`} onKeyDown={handleKey} onBlur={(event) => {
      if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="wrap header-inner">
        <Brand />
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} size={23} />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
        <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation" id="site-navigation">
          {navigation.map(({ href, label }) => <a key={href} href={href} onClick={visit}>{label}</a>)}
          <a className="mobile-contact" href="#contact" onClick={visit}>Start a project <Icon name="upRight" size={16} /></a>
        </nav>
        <Action variant="outline header-contact" href="#contact">Start a project</Action>
      </div>
    </header>
  )
}

// Banner slides use the interior photos from the project images folder.
const slides = [
  { image: bannerOne, position: 'center 58%', title: 'Make room', accent: 'for better living.', copy: 'We design and build interiors for homes, workplaces and shared spaces in Bengaluru.' },
  { image: bannerTwo, position: 'center 58%', title: 'Spaces that', accent: 'feel like home.', copy: 'Thoughtful layouts and rich materials bring comfort to the center of everyday life.' },
  { image: bannerThree, position: 'center 58%', title: 'A softer side', accent: 'of modern.', copy: 'Warm textures, natural light and custom details make a space your own.' },
  { image: bannerFour, position: 'center 58%', title: 'Light, lines', accent: 'and lasting detail.', copy: 'We bring materials, lighting and furniture together in a considered design.' },
  { image: bannerFive, position: 'center 58%', title: 'Made for', accent: 'everyday living.', copy: 'Comfortable spaces shaped around the way you spend time at home.' },
  { image: bannerSix, position: 'center 58%', title: 'Designed to', accent: 'bring us together.', copy: 'From the first plan to the finishing touches, we build spaces to live in fully.' },
]

function Hero() {
  const [index, setIndex] = useState(0)
  const banner = useRef(null)
  const progress = useRef(null)
  const trigger = useRef(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const element = banner.current
    let timer

    function pause() {
      window.clearTimeout(timer)
      setPaused(true)
    }

    function schedule() {
      window.clearTimeout(timer)
      if (motion.matches || document.hidden) return
      timer = window.setTimeout(() => {
        const pin = trigger.current
        if (pin ? window.scrollY < pin.start || window.scrollY >= pin.end : window.scrollY > 0) return
        const next = (index + 1) % slides.length
        goToSlide(next)
      }, 5000)
    }

    function onKey(event) {
      if (['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) pause()
    }

    schedule()
    motion.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    window.addEventListener('wheel', pause, { passive: true })
    window.addEventListener('keydown', onKey)
    element.addEventListener('pointerdown', pause)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
      window.removeEventListener('wheel', pause)
      window.removeEventListener('keydown', onKey)
      element.removeEventListener('pointerdown', pause)
    }
  }, [index, paused])

  useLayoutEffect(() => {
    const element = banner.current
    // Give both end slides a full scroll interval before releasing the pin.
    function sync(self) {
      const position = self.progress * slides.length
      setIndex(Math.min(slides.length - 1, Math.floor(position)))
      progress.current.style.transform = 'scaleX(' + self.progress + ')'
    }

    const media = gsap.matchMedia()
    media.add('(min-width: 1025px) and (min-height: 600px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const pin = ScrollTrigger.create({
        trigger: element,
        pin: true,
        start: 'top top',
        end: () => '+=' + Math.round(Math.max(440, element.offsetHeight * .85) * slides.length),
        onUpdate: sync,
        onRefresh: sync,
      })
      trigger.current = pin
      sync(pin)

      function navigate(event) {
        if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
            (event.target !== document.body && !element.contains(event.target))) return
        if (event.target.closest('input, textarea, select, [contenteditable], .site-nav.is-open')) return
        if (event.key === ' ' && event.target.closest('button, a')) return
        const offset = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ArrowUp: -1,
          ArrowLeft: -1, PageUp: -1, ' ': event.shiftKey ? -1 : 1 }[event.key]
        if (!offset || window.scrollY < pin.start || window.scrollY > pin.end) return
        const next = Math.min(slides.length - 1, Math.floor(pin.progress * slides.length)) + offset
        if (next < 0 || next >= slides.length) return
        event.preventDefault()
        if (!event.repeat) goToSlide(next)
      }
      window.addEventListener('keydown', navigate)
      return () => {
        window.removeEventListener('keydown', navigate)
        pin.kill()
        trigger.current = null
      }
    })
    return () => media.revert()
  }, [])

  function goToSlide(i) {
    const pin = trigger.current
    if (!pin) {
      setIndex(i)
      progress.current.style.transform = 'scaleX(' + (i+1)/slides.length + ')'
      return
    }
    // Move directly to the selected interval so intermediate slides never flash.
    const fraction = i === 0 ? 0 : (i + .5) / slides.length
    window.scrollTo({ top: pin.start + fraction * (pin.end - pin.start), behavior: 'instant' })
  }

  useLayoutEffect(() => {
    const media = gsap.matchMedia(banner)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.slide-copy.active > *, .hero-actions', {
        y: 14, opacity: 0, stagger: .065, duration: .55, ease: 'power3.out',
        clearProps: 'opacity,transform',
      })
    })
    return () => media.revert()
  }, [index])

  return (
    <div className="hero-frame" ref={banner}>
      <section id="featured" tabIndex={-1} className="hero" aria-label="Featured interiors" aria-roledescription="carousel">
        <div className="scenes">
          {slides.map((item, i) => (
            <img key={item.title} style={{ objectPosition: item.position }} src={item.image}
              fetchPriority={i === 0 ? 'high' : 'auto'} alt=""
              className={i === index ? 'current' : i < index ? 'behind' : ''} />
          ))}
        </div>
        <div className="hero-gradients" aria-hidden="true" />
        <div className="wrap banner-inner">
          <div className="hero-content">
            <Eyebrow>Interior design &amp; build</Eyebrow>
            <div className="slide-stack" aria-live={paused ? "polite" : "off"} aria-atomic="true">
              {slides.map((slide, i) => (
                <div key={slide.title} className={i === index ? 'slide-copy active' : 'slide-copy'} aria-hidden={i !== index}>
                  <h1 className="banner-title">{slide.title}</h1>
                  <span className="banner-accent">{slide.accent}</span>
                  <p className="banner-copy">{slide.copy}</p>
                </div>
              ))}
            </div>
            <div className="hero-actions">
              <Action href="#contact">Start a project</Action>
              <Action variant="text-action" href="#work" icon="down">Explore our work</Action>
            </div>
          </div>
          <div className="orbit" role="group" aria-label="Choose an interior">
            {slides.map((item, i) => (
              <button className="preview" key={item.title} aria-label={item.title + ' ' + item.accent}
                aria-pressed={index === i} onClick={() => goToSlide(i)}>
                <img src={item.image} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div className="hero-progress" aria-hidden="true"><div ref={progress} /></div>
      </section>
    </div>
  )
}

function focusService(event) {
  const card = event.currentTarget
  const layer = card.parentElement
  if (!card.matches(':focus-visible') || window.getComputedStyle(layer).position !== 'sticky') return
  const stack = layer.parentElement
  const index = Array.from(stack.children).indexOf(layer)
  window.scrollBy({
    top: stack.getBoundingClientRect().top + index * layer.offsetHeight - parseFloat(window.getComputedStyle(layer).top),
    behavior: 'instant',
  })
}

function Expertise() {
  return (
    <section className="expertise light section" id="expertise" tabIndex={-1} aria-labelledby="expertise-title">
      <div className="wrap">
        <div className="section-intro" data-reveal>
          <div>
            <Eyebrow>Our expertise</Eyebrow>
            <h2 id="expertise-title">Spaces with <em>purpose.</em></h2>
          </div>
          <p>Design, execution, and finishing under one roof. Our services cover the details that make a space work day to day.</p>
        </div>
        <div className="service-stack">
          {services.map((service, index) => (
            <div className="service-layer" id={`service-${service.id}`} key={service.id}>
              <a className="service-card" href="#work" onFocus={focusService}>
                <img src={service.image} alt="" loading="lazy" />
                <div className="service-copy">
                  <div className="service-index">
                    <Icon name={service.icon} size={26} />
                    {String(index + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-link">View work <Icon name="upRight" size={16} /></span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const galleryPhotos = [
  { src: bannerOne, label: 'Warm lounge seating and marble feature wall' },
  { src: terrace, label: 'Covered terrace lounge with architectural lattice' },
  { src: bannerThree, label: 'Double-height living room with sculptural ring chandelier' },
  { src: bannerFour, label: 'Marble fireplace living space with brass accents' },
  { src: bannerFive, label: 'Mezzanine living and dining interior' },
  { src: bannerSix, label: 'Contemporary dark timber living room' },
]

function LuxuryGallery() {
  const [paused, setPaused] = useState(false)
  const [activePhoto, setActivePhoto] = useState(null)
  const modalRef = useRef(null)
  const frameRef = useRef(null)
  const closeRef = useRef(null)
  const originRect = useRef(null)
  const openerRef = useRef(null)

  function closePhoto() {
    setActivePhoto(null)
    originRect.current = null
    openerRef.current?.focus({ preventScroll: true })
    openerRef.current = null
  }

  useEffect(() => {
    if (!activePhoto) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function onKeyDown(event) {
      if (event.key === 'Escape') closePhoto()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activePhoto])

  useLayoutEffect(() => {
    const modal = modalRef.current
    const frame = frameRef.current
    if (!activePhoto || !modal || !frame) return
    closeRef.current?.focus({ preventScroll: true })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const source = originRect.current
    const target = frame.getBoundingClientRect()
    if (!source || !target.width || !target.height) return
    const context = gsap.context(() => {
      gsap.from(modal, {
        opacity: 0,
        duration: 0.28,
        ease: 'power2.out',
        clearProps: 'opacity',
      })
      gsap.fromTo(
        frame,
        {
          x: source.left + source.width / 2 - (target.left + target.width / 2),
          y: source.top + source.height / 2 - (target.top + target.height / 2),
          scaleX: source.width / target.width,
          scaleY: source.height / target.height,
          opacity: 0.65,
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.56,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
      gsap.from('.luxury-close', {
        scale: 0.6,
        opacity: 0,
        delay: 0.22,
        duration: 0.28,
        ease: 'back.out(1.7)',
        clearProps: 'all',
      })
    }, modal)
    return () => context.revert()
  }, [activePhoto])

  function openPhoto(event, photo) {
    openerRef.current = event.currentTarget
    originRect.current = event.currentTarget.getBoundingClientRect()
    setActivePhoto(photo)
  }

  return (
    <section className="luxury section" id="work" tabIndex={-1} aria-labelledby="luxury-title">
      <img className="luxury-bg" src={bannerTwo} alt="" aria-hidden="true" loading="lazy" />
      <div className="luxury-glaze" aria-hidden="true" />
      <div className="wrap">
        <h2 id="luxury-title">A world where luxury meets meaning</h2>
      </div>
      <div className={`luxury-track ${paused || activePhoto ? 'is-paused' : ''}`}>
        {[0, 1].map(copy => (
          <div className="luxury-row" key={copy} aria-hidden={copy === 1}>
            {galleryPhotos.map((photo, i) => (
              <button
                type="button"
                className="luxury-card"
                key={`${copy}-${photo.src}`}
                tabIndex={copy === 1 ? -1 : undefined}
                aria-label={`View larger: ${photo.label}`}
                onClick={event => openPhoto(event, photo)}
              >
                <img src={photo.src} alt={copy === 0 ? photo.label : ''} loading={i < 4 ? 'eager' : 'lazy'} />
              </button>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="luxury-toggle"
        aria-label={paused ? 'Play gallery' : 'Pause gallery'}
        onClick={() => setPaused(!paused)}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 2v12l10-6z' : 'M4 2h3v12H4zM9 2h3v12H9z'} />
        </svg>
      </button>
      {activePhoto && createPortal(
        <div
          ref={modalRef}
          className="luxury-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={event => {
            if (event.target === modalRef.current) closePhoto()
          }}
        >
          <img className="luxury-modal-bg" src={activePhoto.src} alt="" aria-hidden="true" />
          <div ref={frameRef} className="luxury-lightbox-frame">
            <button
              ref={closeRef}
              type="button"
              className="close luxury-close"
              aria-label="Close image"
              onClick={closePhoto}
            >
              <Icon name="close" />
            </button>
            <img src={activePhoto.src} alt={activePhoto.label} />
          </div>
        </div>,
        document.body,
      )}
    </section>
  )
}

function About() {
  return (
    <section className="about section light" id="about" tabIndex={-1} aria-labelledby="about-title">
      <div className="about-inner">
        <div className="about-copy" data-reveal>
          <Eyebrow>About The Divine Interiors</Eyebrow>
          <h2 id="about-title">We design and build <em>interiors in Bengaluru</em></h2>
          <p>From floor plans to custom cabinetry, we bring design and construction together for homes, workplaces and hospitality spaces.</p>
          <Action href="#work" variant="about-link">Explore our work</Action>
        </div>
        <HomeTour />
      </div>
    </section>
  )
}

const designSteps = ['Consultation', 'Design', 'Material Selection', 'Execution', 'Handover']

function DesignProcess() {
  const [split, setSplit] = useState(50)

  return (
    <section className="process section" aria-labelledby="process-title">
      <div className="wrap">
        <Eyebrow>Sketch to reality</Eyebrow>
        <h2 id="process-title">Our Design Process</h2>
        <figure>
          {/* Extract outlines from the same photo so the two views stay aligned at every width. */}
          <svg width="0" height="0" aria-hidden="true" className="process-filter">
            <filter id="pencil-lines" colorInterpolationFilters="sRGB">
              <feColorMatrix type="saturate" values="0" result="gray" />
              <feGaussianBlur in="gray" stdDeviation="2" edgeMode="duplicate" result="soft" />
              <feComposite in="gray" in2="soft" operator="arithmetic" k2="5" k3="-4.86" k4=".86" />
            </filter>
          </svg>
          <div className="comparison" style={{ '--split': split + '%' }}>
            <img src={bannerFour} alt="Living room with a marble feature wall, brass accents and full-height windows" loading="lazy" />
            <div className="comparison-sketch" aria-hidden="true">
              <img src={bannerFour} alt="" loading="lazy" />
            </div>
            <input type="range" min="0" max="100" value={split}
              aria-label="Compare sketch and finished room"
              aria-valuetext={`${split}% sketch, ${100 - split}% finished room`}
              onChange={event => setSplit(event.target.valueAsNumber)} />
            <span className="comparison-divider" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M13 10 7 16l6 6m6-12 6 6-6 6" />
              </svg>
            </span>
          </div>
          <figcaption>Slide to compare the sketch and the finished room</figcaption>
        </figure>
        <div className="process-steps">
          <ol className="process-timeline" aria-label="Design stages">
            {designSteps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

const workPillars = [
  {
    title: 'Residential Living',
    copy: 'Homes, renovations, and warm personal retreats built around daily life.',
  },
  {
    title: 'Workplace & Corporate',
    copy: 'Receptions, studios, and acoustic offices designed for focused teams.',
  },
  {
    title: 'Hospitality Spaces',
    copy: 'Lounges, dining rooms, and guest areas layered with light and texture.',
  },
  {
    title: 'Custom Joinery',
    copy: 'Bespoke cabinetry, panelling, and built-in millwork crafted to exact tolerances.',
  },
  {
    title: 'Concept to Finish',
    copy: 'Single-team coordination from layout and lighting through final handover.',
  },
]

function WorkPillars() {
  return (
    <section className="pillars section" id="pillars" tabIndex={-1} aria-labelledby="pillars-title">
      <img className="pillars-bg" src={woodPhoto} alt="" aria-hidden="true" loading="lazy" />
      <div className="pillars-scrim" aria-hidden="true" />
      <div className="wrap pillars-grid">
        <h2 id="pillars-title" className="sr-only">Our design and build pillars</h2>
        <article className="pillar-card pillar-intro">
          <h3>Our Philosophy</h3>
          <p>Spaces shaped around how you live, gather, and work — crafted end to end in Bengaluru.</p>
          <span className="pillar-num" aria-hidden="true">✦</span>
        </article>
        {workPillars.map((pillar, index) => (
          <article className="pillar-card" key={pillar.title}>
            <h3>{pillar.title}</h3>
            <p>{pillar.copy}</p>
            <span className="pillar-num" aria-hidden="true">({index + 1})</span>
          </article>
        ))}
      </div>
    </section>
  )
}

const benefits = [
  ['armchair', 'Personalised Designs', 'We plan each room around your routines, style and storage needs.'],
  ['layers', 'Quality Materials', 'We help you choose finishes that suit the way you use each space.'],
  ['tag', 'Transparent Pricing', 'We break down costs so you can see how each choice affects your budget.'],
  ['home', 'End-to-End Execution', 'Our team takes care of everything from floor plans to final fittings.'],
  ['person', 'Dedicated Project Management', 'One point of contact keeps you updated and coordinates work on site.'],
  ['calendarCheck', 'Timely Delivery', 'We plan orders and installations around your handover date.'],
]

function WhyChooseUs() {
  return (
    <section className="why-choose section light" aria-labelledby="why-title">
      <div className="wrap">
        <h2 id="why-title" data-reveal>Why Choose Us</h2>
        <ul className="benefits">
          {benefits.map(([icon, title, description]) => (
            <li key={icon} data-reveal>
              <Icon name={icon} size={46} />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Testimonials() {
  const [active, setActive] = useState(1)
  const [compact, setCompact] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [touching, setTouching] = useState(false)
  const [paused, setPaused] = useState(false)
  const start = useRef(null)
  const count = testimonials.length

  useEffect(() => {
    const screen = window.matchMedia('(max-width: 1024px)')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const resize = () => setCompact(screen.matches)
    const preference = () => setPaused(motion.matches)
    resize()
    preference()
    screen.addEventListener('change', resize)
    motion.addEventListener('change', preference)
    return () => {
      screen.removeEventListener('change', resize)
      motion.removeEventListener('change', preference)
    }
  }, [])

  useEffect(() => {
    if (!compact || paused || hovered || touching) return
    const timer = window.setTimeout(() => setActive((active + 1) % count), 6000)
    return () => window.clearTimeout(timer)
  }, [compact, paused, hovered, touching, active, count])

  function release(event) {
    setTouching(false)
    if (!start.current) return
    const dx = event.clientX - start.current.x
    const dy = event.clientY - start.current.y
    start.current = null
    if (Math.abs(dx) > Math.max(32, Math.abs(dy))) {
      setActive((active + (dx < 0 ? 1 : -1) + count) % count)
    }
  }

  return (
    <section className="testimonials section" aria-labelledby="reviews-title"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={() => setHovered(false)}>
      <h2 id="reviews-title" className="sr-only">Sample testimonials</h2>
      <div className="review-stack"
        onPointerDown={e => {
          if (!compact || !e.isPrimary) return
          start.current = { x: e.clientX, y: e.clientY }
          e.currentTarget.setPointerCapture(e.pointerId)
          setTouching(true)
        }}
        onPointerUp={release}
        onPointerCancel={() => { start.current = null; setTouching(false) }}>
        {testimonials.map(({ project, image, quote }, i) => (
          <figure key={project} data-position={(i - active + count) % count} aria-hidden={compact && active !== i}>
            <blockquote>“{quote}”</blockquote>
            <figcaption>
              <img src={image} alt="" loading="lazy" draggable={false} />
              <div>{project}<small>Sample testimonial</small></div>
            </figcaption>
          </figure>
        ))}
      </div>
      {compact && <div className="review-controls">
        {testimonials.map(({project}, i) => (
          <button key={project} aria-label={'Show ' + project} aria-pressed={i === active}
            onClick={() => setActive(i)} />
        ))}
        <button aria-label={paused ? 'Play testimonials' : 'Pause testimonials'}
          onClick={() => setPaused(!paused)}>{paused ? '▶' : 'Ⅱ'}</button>
      </div>}
    </section>
  )
}

function Footer() {
  function prepareEnquiry(event) {
    event.preventDefault()
    const data = new window.FormData(event.currentTarget)
    const body = [
      data.get('message').trim(),
      '',
      data.get('name').trim(),
      data.get('email'),
      data.get('phone').trim(),
    ].join('\r\n')
    window.location.href = `mailto:${contact.email}?subject=Interior%20design%20enquiry&body=${encodeURIComponent(body)}`
  }

  return (
    <footer className="footer">
      <Testimonials />
      <div className="wrap">
        <section className="enquiry section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
          <h2 id="contact-title">Tell us about your project</h2>
          <form onSubmit={prepareEnquiry}>
            <label>Your name
              <input name="name" autoComplete="name" required maxLength={80} pattern=".*\S.*" />
            </label>
            <label>Email address
              <input type="email" name="email" autoComplete="email" required maxLength={254} />
            </label>
            <label className="full-row">Phone number (optional)
              <input type="tel" name="phone" autoComplete="tel" maxLength={24} />
            </label>
            <label className="full-row">Project details
              <textarea name="message" rows={4} required maxLength={1000} placeholder="What space are you planning, and where is it located?" />
            </label>
            <button type="submit" aria-describedby="enquiry-note">Continue to email</button>
            <small id="enquiry-note">Review and send your enquiry in your email app.</small>
          </form>
        </section>
        <div className="footer-main">
          <Brand />
          <h2 className="sr-only">Get in touch</h2>
          <address className="footer-contact">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <div className="phone-links">
              {contact.phone.map(({ label, href }) => <a href={href} key={href}>{label}</a>)}
            </div>
            <p>{contact.address}</p>
          </address>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {contact.name}</small>
          <Action variant="text-action" href="#top" icon="up">Back to top</Action>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const page = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia(page)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]', page.current).forEach((item) => {
        gsap.from(item, {
          y: 24, opacity: 0, duration: 0.72, ease: 'power2.out', clearProps: 'opacity,transform',
          scrollTrigger: { trigger: item, start: 'top 96%', once: true },
        })
      })

      const timeline = page.current.querySelector('.process-timeline')
      const stages = Array.from(timeline.children)
      const layout = gsap.matchMedia(page)
      layout.add('(max-width: 1024px)', () => {
        gsap.from(timeline, {
          '--line-progress': 0, ease: 'none',
          scrollTrigger: { trigger: timeline, start: 'top 80%', end: 'bottom 65%', scrub: .5 },
        })
      })
      layout.add('(min-width: 1025px)', () => {
        const progress = gsap.timeline({
          scrollTrigger: {
            trigger: timeline.parentElement,
            start: 'top 92%',
            end: 'bottom 40%',
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        })
        progress.from(stages, {
          x: (_, stage) => (timeline.offsetWidth / 2 - stage.offsetLeft - stage.offsetWidth / 2) * 0.82,
          rotation: index => (2 - index) * 12,
          scale: 0.58,
          opacity: 0,
          duration: 0.55,
          stagger: { amount: 0.2, from: 'center' },
          ease: 'power2.out',
        }).from(timeline, { '--line-progress': 0, duration: 0.65, ease: 'none' }, 0.45)
      })
      layout.add('(max-width: 1020px)', () => {
        gsap.utils.toArray('.pillar-card', page.current).forEach(card => {
          gsap.from(card, {
            y: 20, opacity: 0, duration: .45, clearProps: 'transform,opacity',
            scrollTrigger: { trigger: card, start: 'top 95%', once: true },
          })
        })
      })
      layout.add('(min-width: 1021px)', () => {
        const pillarsGrid = page.current.querySelector('.pillars-grid')
        const cards = pillarsGrid ? gsap.utils.toArray('.pillar-card', pillarsGrid) : []
        if (pillarsGrid && cards.length) {
          const tilts = [28, -28, 0, 24, 0, -24]
          const getPetalOffset = (card) => {
            const gridRect = pillarsGrid.getBoundingClientRect()
            const cardRect = card.getBoundingClientRect()
            return {
              dx: gridRect.left + gridRect.width / 2 - (cardRect.left + cardRect.width / 2),
              dy: gridRect.top + gridRect.height / 2 - (cardRect.top + cardRect.height / 2),
            }
          }
          gsap.from(cards, {
            x: (_, card) => getPetalOffset(card).dx * 0.82,
            y: (_, card) => getPetalOffset(card).dy * 0.82,
            rotation: index => tilts[index % tilts.length],
            scale: 0.58,
            opacity: 0.8,
            stagger: { amount: 0.2, from: 'center' },
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: pillarsGrid,
              start: 'top 65%',
              end: 'bottom 92%',
              scrub: 0.85,
              invalidateOnRefresh: true,
            },
          })
        }

      })
      const stack = page.current.querySelector('.service-stack')
      const layers = Array.from(stack.children)
      // Allow tall cards to scroll fully into view before they stick.
      const sizeObserver = new ResizeObserver(() => {
        stack.style.setProperty('--layer-height', layers[0].offsetHeight + 'px')
        ScrollTrigger.refresh()
      })
      sizeObserver.observe(layers[0])
      sizeObserver.observe(page.current.querySelector('.tour'))
      layers.slice(0, -1).forEach((layer, index) => {
        gsap.to(layer.firstElementChild, {
          scale: 0.945,
          filter: 'brightness(0.42)',
          ease: 'none',
          scrollTrigger: {
            trigger: stack,
            start: () => `top+=${index * layer.offsetHeight} ${window.getComputedStyle(layer).top}`,
            end: () => `+=${layer.offsetHeight}`,
            scrub: true,
          },
        })
      })

      const hover = gsap.matchMedia(page)
      hover.add('(hover: hover) and (pointer: fine)', () => {
        const cleanup = gsap.utils.toArray('.action', page.current).map((action) => {
          const icon = action.querySelector('.action-icon')
          const nudge = gsap.to(icon, { x: 3, y: -2, duration: 0.26, ease: 'power2.out', paused: true })
          function enter() { nudge.play() }
          function leave() { nudge.reverse() }
          action.addEventListener('pointerenter', enter)
          action.addEventListener('pointerleave', leave)
          return () => {
            action.removeEventListener('pointerenter', enter)
            action.removeEventListener('pointerleave', leave)
          }
        })
        return () => cleanup.forEach((remove) => remove())
      })
      return () => {
        sizeObserver.disconnect()
        layout.revert()
        hover.revert()
      }
    })
    return () => media.revert()
  }, [])

  return (
    <div ref={page} id="top" tabIndex={-1}>
      <a className="skip-link" href="#featured">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Expertise />
        <LuxuryGallery />
        <DesignProcess />
        <WorkPillars />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
