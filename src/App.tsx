import { useEffect, useRef, useState } from 'react'
import type { FormEvent, PointerEvent as ReactPointerEvent, TransitionEvent as ReactTransitionEvent } from 'react'

const PHONE = '99150-08626', TEL = '+919915008626', WA = '919915008626', EMAIL = 'wegentledental@gmail.com'
const CLINIC_NAME = 'Cheshta Smile Centre'
const DUGRI_ADDRESS = '#2259, Backside Ram Lal Bhasin School, Dugri, Phase-I, Ludhiana'
const DUGRI_COORDS = '30.8793938261727,75.83549490530852'
const map = (q: string) => `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`

const services = [
  { t: 'Dental implants', d: 'Durable, natural-looking replacements for missing teeth, placed by a certified implantologist.', img: '1.jpg', h: 18 },
  { t: 'Root canal (RCT)', d: 'Comfortable treatment that saves a painful tooth and ends the ache.', img: 'images (3).jpeg', h: 170 },
  { t: 'Braces & orthodontics', d: 'Straighter teeth and a better bite, for children, teens and adults.', img: 'images (4).jpeg', h: 205 },
  { t: 'Whitening & smile makeover', d: 'Brighter, even teeth and a smile designed around your face.', img: 'teethwhitenening.jpeg', h: 45 },
  { t: 'Cosmetic dentistry', d: 'Fix chips, gaps and stains so your smile looks natural.', img: 'images (5).jpeg', h: 330 },
  { t: 'General & preventive care', d: 'Check-ups, cleaning and fillings that keep small problems small.', img: 'images (1).jpeg', h: 140 },
]
const smileNotes = [
  'A little more comfort. A lot more reasons to smile.',
  'Your smile is yours. Your care should be, too.',
  'Small steps today can make brighter days tomorrow.',
]
const steps = [
  ['Say hello', 'Book on WhatsApp or call us. Tell us if it is pain, looks or a routine check.'],
  ['Check and plan', 'We examine, explain what we see and share your options in plain words.'],
  ['Gentle treatment', 'Care at your pace, with comfort first and no rushing.'],
  ['Stay smiling', 'Simple aftercare and reminders so your results last.'],
]
const patientReviews = [
  { text: 'One of the best dental clinics. The staff is polite and cooperative, doctors explain everything properly, and treatment is done with great care. Very neat and hygienic clinic', name: 'Gurnadar Kaur', initials: 'GK' },
  { text: 'I recently visited Daanta Dental Clinic and was really impressed with the service. The dentist was very knowledgeable and took time to understand my problem before suggesting the best treatment. The whole process was smooth and comfortable. The clinic has a calm environment and uses modern equipment.', name: 'Taranpreet Kaur', initials: 'TK' },
  { text: 'Best dentist in the city,Dr Chestha Bhardwaj is a dedicated and competent doctor, he has a skillful hand and he listens very patiently and clear all your doubt n fears.keep up the good work,highly recommended to everyone', name: 'Agampreet Singh', initials: 'AS' },
  { text: "My overall experience was tooo good , Dr Chestha explained me everything in detail, about my dental condition, procedures , the whole course of treatment, He is so competent in his work , down to earth person , I am so grateful that I chose Garg dental clinic, Don't think just Visit :)", name: 'Daisy Chawla', initials: 'DC' },
  { text: 'I had a badly damaged wisdom tooth that needed to be removed, and chestha smile centre made the entire experience stress-free and also the post-treatment instructions were easy to follow, and my recovery was smooth. I truly appreciate the care and professionalism of the entire team.', name: 'Harleen Kaur', initials: 'HK' },
]
const galleryPhotos = [
  { src: 'gallery1.png', alt: 'Cheshta Smile Centre exterior at night', caption: 'Our clinic' },
  { src: 'gallery2.jpeg', alt: 'Dental studio sign in the waiting area', caption: 'A warm welcome' },
  // { src: 'gallery3.jpeg', alt: 'Clinic entrance and reception area', caption: 'Step inside' },
  { src: 'gallery4.jpeg', alt: 'Reception desk at Cheshta Smile Centre', caption: 'Reception' },
  { src: 'gallery5.jpeg', alt: 'Clinic shelves and patient amenities', caption: 'Thoughtful details' },
  { src: 'gallery6.jpeg', alt: 'Dental tools and equipment', caption: 'Modern technology' },
]

function Tooth({ fill = '#fff' }: { fill?: string }) {
  return (
    <svg viewBox="0 0 100 115" aria-hidden="true">
      <path d="M50 10C30 0 10 15 15 45c3 20 10 25 15 50 3 15 12 10 15-10 2-10 8-10 10 0 3 20 12 25 15 10 5-25 12-30 15-50C90 15 70 0 50 10Z" fill={fill} />
      <path d="M30 28c4-6 10-8 16-7" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
    </svg>
  )
}

function Ph({ n, alt, cls = '', h = 170 }: { n: string; alt: string; cls?: string; h?: number }) {
  const [bad, setBad] = useState(false)
  return (
    <div className={`ph ${cls}`} style={{ ['--h' as string]: h }}>
      {bad ? <div className="fb"><Tooth fill="rgba(255,255,255,.85)" /></div> : <img src={`/images/${n}`} alt={alt} loading="lazy" onError={() => setBad(true)} />}
    </div>
  )
}

function SocialLinks({ className }: { className: string }) {
  return (
    <div className={className}>
      <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label={`${CLINIC_NAME} on WhatsApp`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.3Z" /><path d="M8.4 7.6c-.3.3-.5.8-.4 1.4.1.6.5 1.5 1.1 2.3a10 10 0 0 0 3.1 2.9c1 .6 1.8.8 2.4.8.5 0 .9-.3 1.2-.6.2-.3.4-.8.4-1.1l-1.9-.9-.8.9c-.2.2-.5.2-.7.1a7.1 7.1 0 0 1-3-2.9c-.1-.2-.1-.5.1-.7l.6-.7-.8-1.8-.7.3Z" /></svg></a>
      <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label={`${CLINIC_NAME} on Facebook`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1Z" /></svg></a>
      <a href="https://www.instagram.com/drcheshta_smile_centre/" target="_blank" rel="noreferrer" aria-label={`${CLINIC_NAME} on Instagram`}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="icon-fill" cx="17.5" cy="6.5" r="1" /></svg></a>
    </div>
  )
}

function Compare() {
  const [v, setV] = useState(50)
  return (
    <div className="cmp">
      <Ph n="Screenshot 2026-12-08 230641.png" alt="Smile after whitening" h={170} cls="fill" />
      <Ph n="Screenshot 2026-12-08 230631.png" alt="Smile before whitening" h={45} cls="fill top" />
      <style>{`.cmp .top{clip-path:inset(0 ${100 - v}% 0 0)}`}</style>
      <span className="tag l">Before</span><span className="tag r">After</span>
      <div className="knob" style={{ left: `${v}%` }}>⇄</div>
      <input type="range" min={0} max={100} value={v} onChange={e => setV(+e.target.value)} aria-label="Drag to compare before and after" />
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [smileNote, setSmileNote] = useState(0)
  const [selectedService, setSelectedService] = useState(services[0].t)
  const [activePosition, setActivePosition] = useState(1)
  const [reviewsPerView, setReviewsPerView] = useState(2)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const [isJumping, setIsJumping] = useState(false)
  const reviewDragStart = useRef<{ x: number; pointerId: number } | null>(null)

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const breakpoint = window.matchMedia('(max-width: 600px)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateReviewsPerView = () => {
      setReviewsPerView(breakpoint.matches ? 1 : 2)
      if (reducedMotion.matches) {
        setActivePosition(current => ((current - 1 + patientReviews.length) % patientReviews.length) + 1)
      }
    }
    updateReviewsPerView()
    breakpoint.addEventListener('change', updateReviewsPerView)
    reducedMotion.addEventListener('change', updateReviewsPerView)
    return () => {
      breakpoint.removeEventListener('change', updateReviewsPerView)
      reducedMotion.removeEventListener('change', updateReviewsPerView)
    }
  }, [])

  const reviewCount = patientReviews.length
  const activeReview = (activePosition - 1 + reviewCount) % reviewCount
  const carouselReviews = [
    { review: patientReviews[reviewCount - 1], reviewIndex: reviewCount - 1, key: 'clone-before' },
    ...patientReviews.map((review, reviewIndex) => ({ review, reviewIndex, key: review.name })),
    ...patientReviews.slice(0, 2).map((review, reviewIndex) => ({ review, reviewIndex, key: `clone-after-${reviewIndex}` })),
  ]
  const stepReviewPosition = (direction: number) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setActivePosition(current => reducedMotion
      ? ((current - 1 + direction + reviewCount) % reviewCount) + 1
      : current + direction)
  }
  const startReviewDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    reviewDragStart.current = { x: event.clientX, pointerId: event.pointerId }
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
    if (event.pointerType === 'mouse') event.preventDefault()
  }
  const moveReviewDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reviewDragStart.current?.pointerId === event.pointerId) {
      setDragOffset(event.clientX - reviewDragStart.current.x)
    }
  }
  const endReviewDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = reviewDragStart.current
    if (drag?.pointerId !== event.pointerId) return
    const distance = event.clientX - drag.x
    reviewDragStart.current = null
    setDragOffset(0)
    setIsDragging(false)
    if (Math.abs(distance) > 48) stepReviewPosition(distance < 0 ? 1 : -1)
  }
  const cancelReviewDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reviewDragStart.current?.pointerId !== event.pointerId) return
    reviewDragStart.current = null
    setDragOffset(0)
    setIsDragging(false)
  }
  const finishReviewTransition = (event: ReactTransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return
    const jumpTarget = activePosition === 0 ? reviewCount : activePosition === reviewCount + 1 ? 1 : null
    if (jumpTarget === null) return
    setIsJumping(true)
    setActivePosition(jumpTarget)
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => setIsJumping(false)))
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = `Hello ${CLINIC_NAME}, I'd like to book an appointment.%0AName: ${f.get('name')}%0APhone: ${f.get('phone')}%0ATreatment: ${f.get('svc')}%0APreferred date: ${f.get('date')}%0ANote: ${f.get('note')}`
    setSent(true)
    window.open(`https://wa.me/${WA}?text=${msg}`, '_blank')
  }

  return (
    <>
      <div className="topbar" aria-label="Clinic contact and social links">
        <div className="topbar-contact">
          <a href={`tel:${TEL}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" /></svg>{PHONE}</a>
          <a href={`mailto:${EMAIL}`}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>{EMAIL}</a>
        </div>
        <SocialLinks className="topbar-social social-links" />
      </div>
      <header className="nav">
        <a className="brand" href="#top"><img className="brand-logo" src="/images/logo.jpeg" alt={`${CLINIC_NAME} logo`} />{CLINIC_NAME}</a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation">{open ? '×' : '☰'}</button>
        <button className={`menu-backdrop${open ? ' open' : ''}`} onClick={() => setOpen(false)} aria-label="Close menu" aria-hidden={!open} disabled={!open} />
        <nav id="primary-navigation" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="#services">Treatments</a><a href="#doctor">Doctor</a><a href="#process">Process</a><a href="#results">Results</a><a href="#gallery">Gallery</a><a href="#reviews">Testimonials</a><a href="#contact">Contact</a>
          <a className="btn sm" href="#book">Book visit</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-txt">
            <p className="pill">Gentle dental care · Dugri, Ludhiana</p>
            <h1><span>Smile brighter.</span><br /><span className="heading-accent">Feel cared for.</span></h1>
            <p className="lead">Thoughtful care for healthier smiles, with Dr. Cheshta Bharadwaj. Implants, root canals, braces and smile makeovers—clearly explained and gently done.</p>
            <div className="row"><a className="btn coral" href="#book">Book an appointment</a><a className="btn ghost" href={`tel:${TEL}`}>Call {PHONE}</a></div>
            <div className="smile-note" aria-live="polite">
              <span className="note-mark" aria-hidden="true">“</span>
              <p>{smileNotes[smileNote]}</p>
              <button type="button" aria-label="Show another smile note" onClick={() => setSmileNote((smileNote + 1) % smileNotes.length)}>↻</button>
            </div>
          </div>
          <div className="hero-art">
            <Ph n="images.jpeg" alt="Patient receiving dental care" cls="arch" h={165} />
            <div className="chip c1"><b>Certified</b><span>Implantologist</span></div>
            <div className="chip c2"><b>B.D.S. </b><span>Dr. Cheshta Bharadwaj</span></div>
            <div className="chip c3"><span className="dot" />Booking open on WhatsApp</div>
            <span className="hero-spark" aria-hidden="true">✳</span>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>{[...services, ...services].map((s, i) => <span key={i}>{s.t}<i>✦</i></span>)}</div>
        </div>

        <section id="services" className="sec services">
          <div className="head rv">
            <p className="eyebrow">Care for every kind of smile</p>
            <h2>Find the care that feels right for you.</h2>
            <p>From a routine clean to a full smile makeover, start with a conversation. We’ll help you understand your options.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <article className="service-card rv" style={{ transitionDelay: `${i * 70}ms` }} key={s.t}>
                <Ph n={s.img} alt={s.t} h={s.h} cls="service-photo" />
                <div className="service-copy">
                  <span className="service-number">0{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <button type="button" className="service-link" onClick={() => {
                    setSelectedService(s.t)
                    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })
                  }}>Ask about this <span aria-hidden="true">↗</span></button>
                </div>
              </article>
            ))}
          </div>
          <aside className="care-callout rv">
            <Ph n="images (6).jpeg" alt="Toothache illustration" cls="callout-photo" h={110} />
            <div><p className="eyebrow">Tooth bothering you?</p><h3>Let’s talk about getting you comfortable.</h3></div>
            <a className="btn callout-btn" href={`tel:${TEL}`}>Call {PHONE} <span aria-hidden="true">↗</span></a>
          </aside>
        </section>

        <section id="doctor" className="sec doc">
          <Ph n="chestha.jpg" alt="Dr. Cheshta Bhardwaj" cls="portrait rv" h={160} />
          <div className="rv">
            <h2>Meet Dr. Cheshta Bhardwaj</h2>
            <p>A dentist with a B.D.S. and certified implantologist, Dr. Bhardwaj built {CLINIC_NAME} around one idea: dental care should be calm, honest and gentle.</p>
            <p>You get a clear diagnosis, simple options and no surprises, whether you come for a check-up or a full smile makeover.</p>
            <ul className="facts"><li><b>B.D.S. </b>Dental degree</li><li><b>Certified</b>Implantologist</li><li><b>Location</b>Ludhiana</li></ul>
          </div>
        </section>

        <section id="process" className="sec steps">
          <h2 className="rv">Four unhurried steps, start to smile</h2>
          <div className="stepgrid">
            {steps.map(([t, d], i) => (
              <div className="step rv" style={{ transitionDelay: `${i * 90}ms` }} key={t}><em>{i + 1}</em><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </section>

        <section id="results" className="sec results">
          <Compare />
          <div className="rv">
            <p className="eyebrow">Every smile is unique</p>
            <h2>A little look at what’s possible.</h2>
            <p>Explore this smile comparison, then talk with us about goals and treatment options that may suit you. Results vary from person to person.</p>
            <ul className="ticks"><li>Care options explained clearly</li><li>A plan shaped around your needs</li><li>Patient photos shared only with permission</li></ul>
          </div>
        </section>

        <section id="gallery" className="sec gallery">
          <div className="head rv">
            <p className="eyebrow">A look around {CLINIC_NAME}</p>
            <h2>Our clinic, in pictures.</h2>
            <p>A few views of our clinic and the spaces where we welcome you.</p>
          </div>
          <div className="gallery-grid">
            {galleryPhotos.map(({ src, alt, caption }, i) => (
              <figure className="gallery-card rv" style={{ transitionDelay: `${i * 70}ms` }} key={src}>
                <img src={`/images/${src}`} alt={alt} loading="lazy" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="reviews" className="sec rev">
          <div className="patient-reviews rv">
            <div className="sample-reviews-head">
              <div>
                <h3>Patient reviews</h3>
                <p className="testimonial-hint">Drag with your mouse or swipe to browse.</p>
              </div>
            </div>
            <div className="testimonial-slider" role="region" aria-label="Patient testimonials" aria-roledescription="carousel">
              <div
                className={`testimonial-viewport${isDragging ? ' is-dragging' : ''}`}
                onPointerDown={startReviewDrag}
                onPointerMove={moveReviewDrag}
                onPointerUp={endReviewDrag}
                onPointerCancel={cancelReviewDrag}
              >
                <div
                  className="testimonial-track"
                  onTransitionEnd={finishReviewTransition}
                  style={{
                    width: `${carouselReviews.length * 100 / reviewsPerView}%`,
                    transform: `translateX(calc(-${activePosition * 100 / carouselReviews.length}% + ${dragOffset}px))`,
                    transition: isJumping || isDragging ? 'none' : undefined,
                  }}
                >
                  {carouselReviews.map(({ review, reviewIndex, key }, i) => (
                    <div
                      className="testimonial-slide"
                      key={key}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`Review ${reviewIndex + 1} of ${reviewCount}: ${review.name}`}
                      aria-hidden={i < activePosition || i >= activePosition + reviewsPerView}
                      style={{ flex: `0 0 ${100 / carouselReviews.length}%` }}
                    >
                      <figure className="sample-review">
                        <div className="reviewer">
                          <span className="review-avatar" aria-hidden="true">{review.initials}</span>
                          <div className="reviewer-details">
                            <figcaption>{review.name}</figcaption>
                            <span className="review-stars" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                          </div>
                        </div>
                        <blockquote>{review.text}</blockquote>
                      </figure>
                    </div>
                  ))}
                </div>
              </div>
              <div className="testimonial-controls">
                <button type="button" className="testimonial-arrow" aria-label="Previous review" onClick={() => stepReviewPosition(-1)}>‹</button>
                <div className="testimonial-dots" role="group" aria-label="Choose a testimonial">
                  {patientReviews.map((review, i) => (
                    <button
                      type="button"
                      className={activeReview === i ? 'active' : ''}
                      aria-label={`Show review ${i + 1}: ${review.name}`}
                      aria-current={activeReview === i ? 'true' : undefined}
                      onClick={() => { if (activeReview !== i) setActivePosition(i + 1) }}
                      key={review.name}
                    />
                  ))}
                </div>
                <span className="testimonial-count" aria-live="polite" aria-atomic="true" aria-label={`Showing review ${activeReview + 1}${reviewsPerView === 2 ? ` and review ${(activeReview + 1) % reviewCount + 1}` : ''} of ${reviewCount}`}>
                  {activeReview + 1}{reviewsPerView === 2 ? ` & ${(activeReview + 1) % reviewCount + 1}` : ''} / {reviewCount}
                </span>
                <button type="button" className="testimonial-arrow" aria-label="Next review" onClick={() => stepReviewPosition(1)}>›</button>
              </div>
            </div>
          </div>
        </section>

        <section id="book" className="sec book">
          <div className="rv">
            <h2>Book your visit</h2>
            <p>Send your details and we will confirm your slot on WhatsApp.</p>
            <p className="big">{PHONE}</p>
            <Ph n="images (2).jpeg" alt="Child receiving a dental check-up" cls="side" h={170} />
          </div>
          <form onSubmit={submit} className="rv">
            <label>Your name<input name="name" required placeholder="Full name" /></label>
            <label>Phone<input name="phone" required type="tel" placeholder="10-digit mobile number" /></label>
            <label>Treatment<select name="svc" value={selectedService} onChange={e => setSelectedService(e.target.value)}>{services.map(s => <option key={s.t}>{s.t}</option>)}<option>Not sure yet</option></select></label>
            <label>Preferred date<input name="date" type="date" /></label>
            <label>Anything we should know?<textarea name="note" rows={3} /></label>
            <button className="btn coral" type="submit">Send on WhatsApp</button>
            {sent && <p className="ok">Opening WhatsApp. We will confirm your slot soon.</p>}
          </form>
        </section>

        <section id="contact" className="sec contact rv">
          <div>
            <h2>Find us</h2>
            <p>{DUGRI_ADDRESS}</p>
            <p><a href={`tel:${TEL}`}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <SocialLinks className="contact-social social-links" />
          </div>
          <iframe title="Clinic map" src={map(DUGRI_COORDS)} loading="lazy" />
        </section>
      </main>

      <footer><span className="heart" /> {CLINIC_NAME} · Dr. Cheshta Bharadwaj, B.D.S., Certified Implantologist · Ludhiana</footer>
      <a className="wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><img src="/images/whatsapp.jpeg" alt="" /></a>
    </>
  )
}
