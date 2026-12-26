import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const questions = ['Taha ki jaan ho? ', 'Kia aap Taha ki wifey banna pasand karengi? 💍']
const cheers = ['Congratulations! Aap officially Taha ki jaan ho 🥰', 'Congratulations, wifey! 💍 Taha ki khushi ka thikana nahi 🎉']

export function Questions({ onDone, Confetti }) {
  const [q, setQ] = useState(0)
  const [yes, setYes] = useState(false)
  const [pos, setPos] = useState(null)
  // jumps to the top or bottom band, so it never covers the Yes button
  const run = () => setPos({
    left: 5 + Math.random() * 65 + 'vw',
    top: (Math.random() < .5 ? 4 + Math.random() * 14 : 76 + Math.random() * 12) + 'vh'
  })
  const next = () => {
    if (q === questions.length - 1) return onDone()
    setQ(q + 1); setYes(false); setPos(null)
  }
  return (
    <div className="welcome">
      {yes ? (
        <>
          <Confetti />
          <motion.div className="sparkle" initial={{ scale: 0 }} animate={{ scale: 1, rotate: 360 }}>🎊✨🎉</motion.div>
          <h2 role="status">{cheers[q]}</h2>
          <button className="btn" onClick={next}>{q ? 'See your surprise' : 'Next question'}</button>
        </>
      ) : (
        <>
          <h2>{questions[q]}</h2>
          <button className="btn pulse" onClick={() => setYes(true)}>Yes ❤️</button>
          <button className={'btn no' + (pos ? ' away' : '')} style={pos || undefined}
            onPointerEnter={run} onPointerDown={run} onClick={run}>No 🙈</button>
        </>
      )}
    </div>
  )
}

const notes = ['Meri jaan', 'Princess', 'Cutie', 'My love', 'Pyaari', 'My dream', 'My heart', 'Mehak jee']

export function Balloons() {
  const [popped, setPopped] = useState([])
  const done = popped.length === notes.length
  return (
    <section>
      <h2>Pop the balloons 🎈</h2>
      <p role="status">{done ? 'Sab pop ho gaye! Happy Birthday, meri jaan 💗' : `${popped.length} of ${notes.length} popped`}</p>
      <div className="balloons">{notes.map((n, i) =>
        <div key={n}>
          <AnimatePresence mode="wait">
            {popped.includes(i) ? (
              <motion.span key="note" initial={{ scale: 0 }} animate={{ scale: 1 }}>✨<br />{n}</motion.span>
            ) : (
              <motion.button key="b" className="balloon" aria-label={`Pop balloon ${i + 1}`}
                style={{ '--h': 290 + (i % 4) * 22, animationDelay: -i * .4 + 's' }}
                exit={{ scale: 1.6, opacity: 0 }} transition={{ duration: .15 }}
                onClick={() => setPopped((p) => [...p, i])} />
            )}
          </AnimatePresence>
        </div>)}
      </div>
      {done && <button className="btn" onClick={() => setPopped([])}>Play again</button>}
    </section>
  )
}
