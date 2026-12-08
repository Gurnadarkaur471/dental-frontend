import { useEffect, useState, FormEvent } from 'react'

const PHONE = '99150-08626', TEL = '+919915008626', WA = '919915008626', EMAIL = 'wegentledental@gmail.com'
const ADDR1 = '#2259, Backside Ram Lal Bhasin School, Dugri, Phase-I, Ludhiana'
const ADDR2 = 'Maharaja Aggarsen Charitable Dispensary, Senior Citizen Home, Near Shifaly School, Sunder Nagar, Ludhiana'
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
const visitHighlights = [
  { t: 'A warm welcome', d: 'Tell us what’s on your mind, whether it’s discomfort, a routine check or a change you’d like to make.' },
  { t: 'Clear next steps', d: 'We’ll explain what we find and talk through your options before treatment.' },
  { t: 'Care at your pace', d: 'There’s room for your questions, comfort and simple aftercare guidance.' },
]
const sampleReviews = [
  'The team explained everything clearly and helped me feel comfortable.',
  'I appreciated having time to ask questions and understand my options.',
  'The visit felt calm, and I left knowing what my next steps were.',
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
  const [loc, setLoc] = useState(ADDR1)
  const [smileNote, setSmileNote] = useState(0)
  const [selectedService, setSelectedService] = useState(services[0].t)

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 })
    document.querySelectorAll('.rv').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = `Hello Daanta Dental, I'd like to book an appointment.%0AName: ${f.get('name')}%0APhone: ${f.get('phone')}%0ATreatment: ${f.get('svc')}%0APreferred date: ${f.get('date')}%0ANote: ${f.get('note')}`
    setSent(true)
    window.open(`https://wa.me/${WA}?text=${msg}`, '_blank')
  }

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top"><span className="heart" />Daanta</a>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          <a href="#services">Treatments</a><a href="#doctor">Doctor</a><a href="#process">Process</a><a href="#results">Results</a><a href="#contact">Contact</a>
          <a className="btn sm" href="#book">Book visit</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-txt">
            <p className="pill">Gentle dental care · Dugri, Ludhiana</p>
            <h1><span>Smile brighter.</span><br /><span className="heading-accent">Feel cared for.</span></h1>
            <p className="lead">Thoughtful care for healthier smiles, with Dr. Cheshta Sharma. Implants, root canals, braces and smile makeovers—clearly explained and gently done.</p>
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
            <div className="chip c2"><b>B.D.S. (Pb.)</b><span>Dr. Cheshta Sharma</span></div>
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
          <Ph n="chestha.jpg" alt="Dr. Cheshta Sharma" cls="portrait rv" h={160} />
          <div className="rv">
            <h2>Meet Dr. Cheshta Sharma</h2>
            <p>A dentist with a B.D.S. (Pb.) and certified implantologist, Dr. Sharma built Daanta around one idea: dental care should be calm, honest and gentle.</p>
            <p>You get a clear diagnosis, simple options and no surprises, whether you come for a check-up or a full smile makeover.</p>
            <ul className="facts"><li><b>B.D.S. (Pb.)</b>Dental degree</li><li><b>Certified</b>Implantologist</li><li><b>2</b>Ludhiana locations</li></ul>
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

        <section id="reviews" className="sec rev">
          <div className="expectation-head rv">
            <p className="eyebrow">The Daanta approach</p>
            <h2>Care that puts you at ease.</h2>
            <p>From your first question to your aftercare, we want every step to feel clear and comfortable.</p>
          </div>
          <div className="promise-grid">
            {visitHighlights.map(({ t, d }, k) => (
              <article className="promise-card rv" style={{ transitionDelay: `${k * 80}ms` }} key={t}>
                <span className="promise-index">0{k + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
          <div className="sample-reviews rv">
            <div className="sample-reviews-head">
              <h3>Sample reviews</h3>
              <p>Example wording only—not real patient feedback. Replace with consented reviews before publishing.</p>
            </div>
            <div className="sample-review-grid">
              {sampleReviews.map((review, k) => (
                <figure className="sample-review" key={review}>
                  <span className="sample-quote" aria-hidden="true">“</span>
                  <blockquote>{review}</blockquote>
                  <figcaption>Example {k + 1}</figcaption>
                </figure>
              ))}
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
            <div className="tabs">
              <button className={loc === ADDR1 ? 'on' : ''} onClick={() => setLoc(ADDR1)}>Dugri clinic</button>
              <button className={loc === ADDR2 ? 'on' : ''} onClick={() => setLoc(ADDR2)}>Sunder Nagar</button>
            </div>
            <p>{loc}</p>
            <p><a href={`tel:${TEL}`}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>
          <iframe title="Clinic map" src={map(loc)} loading="lazy" />
        </section>
      </main>

      <footer><span className="heart" /> Daanta Dental Clinic · Dr. Cheshta Sharma, B.D.S. (Pb.), Certified Implantologist · Ludhiana</footer>
      <a className="wa" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">💬</a>
    </>
  )
}
