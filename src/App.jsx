import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { message, letter, photos, wishes } from './content.js'
import Gift from './Gift.jsx'
import { Questions, Balloons } from './Games.jsx'

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } }

function Particles({ items, count, className }) {
  const list = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 100 + '%', animationDelay: -Math.random() * 12 + 's',
    animationDuration: 6 + Math.random() * 7 + 's', fontSize: 10 + Math.random() * 16,
    '--c': ['#e8558a', '#a98be8', '#ffc857', '#fff'][i % 4]
  })), [count])
  return <div className={className} aria-hidden="true">{list.map((s, i) =>
    <span key={i} style={s}>{items[i % items.length]}</span>)}</div>
}
const Confetti = () => <Particles className="confetti" count={50} items={['']} />

const Cake = () => (
  <div className="cake" role="img" aria-label="Birthday cake with three candles">
    <div className="candles"><i /><i /><i /></div>
    <div className="tier top" /><div className="tier base" /><div className="plate" />
  </div>
)

function Letter() {
  const [open, setOpen] = useState(false)
  return (
    <section id="letter">
      <h2>A letter for you</h2>
      {!open ? (
        <div className="envelope-wrap">
          <Particles className="hearts local" count={8} items={['♥']} />
          <motion.button className="envelope" initial="rest" whileTap="go" aria-label="Open the envelope"
            animate="rest" onClick={() => setOpen('opening')}>
            <span className="name">Mehak</span><span className="seal">♥</span>
          </motion.button>
          <button className="btn" onClick={() => setOpen('opening')}>Open My Letter 💌</button>
        </div>
      ) : open === 'opening' ? (
        <div className="envelope-wrap">
          <div className="envelope">
            <motion.span className="flap" initial={{ rotateX: 0 }} animate={{ rotateX: 180 }}
              transition={{ delay: .6, duration: .8 }} />
            <motion.span className="seal" animate={{ scale: [1, 1.4, 0], rotate: 30 }} transition={{ duration: .6 }} />
            <motion.span className="peek" initial={{ y: 40 }} animate={{ y: -70 }}
              transition={{ delay: 1.3, duration: .8 }} onAnimationComplete={() => setOpen('read')} />
          </div>
        </div>
      ) : (
        <motion.article className="paper" initial={{ opacity: 0, scaleY: .3 }} animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: .8 }}>
          {letter.split('\n\n').map((p, i) =>
            <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .6 + i * .35 }}>{p}</motion.p>)}
          <p className="sign">With all my love,<br />Taha ❤️</p>
        </motion.article>
      )}
    </section>
  )
}

function Gallery({ onViewing }) {
  const [view, setView] = useState(null)
  const step = (d) => (ev) => { ev.stopPropagation()
    const i = (view + d + photos.length) % photos.length
    setView(i); onViewing(photos[i].music)
  }
  return (
    <section>
      <h2>Our memories</h2>
      <div className="grid">{photos.map((p, i) =>
        <motion.button key={p.src} className="photo" onClick={() => { setView(i); onViewing(photos[i].music) }}
          initial={{ opacity: 0, y: 50, rotate: i % 2 ? 9 : -9 }}
          whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 2.5 : -2.5 }}
          whileHover={{ scale: 1.05, rotate: 0 }} whileTap={{ scale: .97 }}
          viewport={{ once: true, amount: .3 }} transition={{ type: 'spring', bounce: .4 }}>
          <img src={p.src} alt={p.caption} loading="lazy" />
          <span>{p.caption}</span>
        </motion.button>)}
      </div>
      {view !== null && (
        <div className="lightbox" role="dialog" onClick={() => { setView(null); onViewing(null) }}>
          <motion.img key={view} src={photos[view].src} alt={photos[view].caption}
            initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} />
          <p>{photos[view].caption}</p>
          <div className="nav">
            <button className="btn" onClick={step(-1)}>Previous</button>
            <button className="btn" autoFocus>Close</button>
            <button className="btn" onClick={step(1)}>Next</button>
          </div>
        </div>
      )}
    </section>
  )
}

export default function App() {
  const [started, setStarted] = useState(false)
  const [asked, setAsked] = useState(false)
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const memoryAudio = useRef(null)
  // called straight from the tap, so phones allow the track to start
  const switchTrack = (src) => {
    if (!playing) return
    const main = audio.current, memory = memoryAudio.current
    if (!src) { memory.pause(); main.play(); return }
    main.pause()
    if (memory.getAttribute('src') !== src) memory.src = src
    memory.play().catch((err) => { if (err.name !== 'AbortError') main.play() })
  }
  const pauseForGift = () => { audio.current.pause(); memoryAudio.current.pause() }
  const closeGift = () => { if (playing) audio.current.play().catch(() => {}); window.scrollTo(0, 0) }
  const { scrollYProgress } = useScroll()
  const drift = useTransform(scrollYProgress, [0, 1], [0, -200])

  const play = () => audio.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  const toggle = () => playing ? (audio.current.pause(), setPlaying(false)) : play()

  return (
    <>
      <audio ref={audio} src="/music.mp3" preload="auto" loop />
      <audio ref={memoryAudio} preload="none" loop />
      <motion.div className="glow" style={{ y: drift }} />
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.main key="welcome" className="welcome" exit={{ opacity: 0, scale: 1.15 }}>
            <h1>Something Special Is Waiting For You, Mehak ❤️</h1>
            <p>A little surprise, made with lots of love.</p>
            <button className="btn pulse" onClick={() => { setStarted(true); play() }}>Open Your Surprise ✨</button>
          </motion.main>
        ) : !asked ? (
          <motion.main key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Questions Confetti={Confetti} onDone={() => { setAsked(true); window.scrollTo(0, 0) }} />
          </motion.main>
        ) : (
          <motion.main key="party" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Particles className="hearts" count={16} items={['♥', '✦', '•']} />
            <section className="hero">
              <Confetti />
              <motion.h1 initial={{ scale: .6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', delay: .3 }}>Happy Birthday, My Mehak! ❤️</motion.h1>
              <Cake />
              <p>Scroll down, there is more for you</p>
            </section>
            <section>
              <h2>You are special</h2>
              {message.map((m, i) => <motion.p key={i} {...reveal}>{m}</motion.p>)}
            </section>
            <Letter />
            <Gallery onViewing={switchTrack} />
            <Balloons />
            <Gift onOpen={pauseForGift} onClose={closeGift} />
            <section>
              <h2>My prayers for you</h2>
              <div className="wishes">{wishes.map(([t, w]) =>
                <motion.div key={t} {...reveal}><h3>{t}</h3><p>{w}</p></motion.div>)}</div>
            </section>
            <motion.section className="hero" viewport={{ once: true, amount: .4 }}
              onViewportEnter={(e) => e?.target.classList.add('party')}>
              <Confetti />
              <h1>Once Again, Happy Birthday Mehak! ❤️</h1>
              <p>May Allah bless you with endless happiness, success, peace, and everything your heart wishes for. Always keep smiling. You deserve all the beautiful things in life.</p>
              <p className="sign">Forever With Love,<br />Taha ❤️</p>
            </motion.section>
          </motion.main>
        )}
      </AnimatePresence>
      {started && <button className={'music' + (playing ? ' on' : '')} onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? '♫' : '▶'}</button>}
    </>
  )
}
