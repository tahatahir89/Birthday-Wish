import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './gift.css'

const slides = [1, 2, 3, 4, 5].map((n) => `/gift/${n}.jpg`)
const scatter = (n) => Array.from({ length: n }, () => ({
  left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
  animationDelay: -Math.random() * 8 + 's', animationDuration: 5 + Math.random() * 5 + 's'
}))
const petals = scatter(28), sparks = scatter(40)

export default function Gift({ onOpen, onClose }) {
  const [run, setRun] = useState(0) // 0 = closed, a new number replays everything
  const [done, setDone] = useState(false)
  const stage = useRef(null)
  const song = useRef(null)

  // play() is called straight from the tap so phones allow the sound
  const start = () => {
    onOpen(); setDone(false); setRun((r) => r + 1)
    song.current.currentTime = 0
    song.current.play().catch(() => {})
  }
  const close = () => { song.current.pause(); setRun(0); onClose() }

  useEffect(() => {
    if (!run) return
    document.body.style.overflow = 'hidden'
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setDone(true) })
      tl.from('.box', { scale: 0, rotate: -20, duration: .8, ease: 'back.out(2)' })
        .to('.box', { rotate: 6, duration: .09, repeat: 11, yoyo: true })
        .to('.lid', { y: -220, rotate: -35, opacity: 0, duration: .7, ease: 'power2.out' })
        .fromTo('.burst', { scale: 0, opacity: 1 }, { scale: 9, opacity: 0, duration: 1.2 }, '<')
        .to('.box', { scale: 0, opacity: 0, duration: .5 }, '-=.5')
      slides.forEach((_, i) => {
        const el = `.slide-${i}`
        tl.fromTo(el, { autoAlpha: 0, scale: .7, x: i % 2 ? 140 : -140, rotate: i % 2 ? 10 : -10 },
          { autoAlpha: 1, scale: 1, x: 0, rotate: 0, duration: 1.3, ease: 'power3.out' })
          .to(el, { scale: 1.06, duration: 3, ease: 'none' })
        if (i < slides.length - 1) tl.to(el, { autoAlpha: 0, scale: 1.2, filter: 'blur(10px)', duration: .8 })
      })
    }, stage)
    return () => { ctx.revert(); document.body.style.overflow = '' }
  }, [run])

  return (
    <section className="gift-ask">
      <audio ref={song} src="/gift/song.mp3" preload="none" loop />
      <h2>Madam jee gift bhi hai 😘</h2>
      <button className="btn pulse" onClick={start}>Open My Gift 🎁</button>
      {run > 0 && (
        <div key={run} ref={stage} className="velvet" role="dialog" aria-label="Your gift">
          {petals.map((s, i) => <i key={'p' + i} className="petal" style={s} />)}
          {sparks.map((s, i) => <b key={'s' + i} className="spark" style={s}>✦</b>)}
          <div className="burst" />
          <div className="box"><div className="lid">🎀</div><div className="body" /></div>
          {slides.map((src, i) => <img key={src} className={`slide slide-${i}`} src={src} alt={`Sketch ${i + 1} of Mehak`} />)}
          {done && (
            <div className="gift-end">
              <p>🌹 Only for you, meri jaan 🌹</p>
              <button className="btn" onClick={start}>Play Again</button>
              <button className="btn" onClick={close}>Close</button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
