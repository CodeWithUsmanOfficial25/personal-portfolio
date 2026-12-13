import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react'

const technologies = ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB']

export default function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <span className="status-dot" /> Available for opportunities
        </motion.div>

        <motion.p className="hero-overline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .12 }}>
          HELLO, I'M
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .7 }}>
          Usman<br />Elahi<span className="hero-period">.</span>
        </motion.h1>

        <motion.h2 className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }}>
          Frontend Developer <span>& React.js Developer</span>
        </motion.h2>

        <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .38 }}>
          I build modern, responsive and interactive web experiences with clean code,
          thoughtful design and a focus on real-world problems.
        </motion.p>

        <motion.div className="hero-tech" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .46 }}>
          {technologies.map(item => <span key={item}>{item}</span>)}
        </motion.div>

        <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .54 }}>
          <a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={18} /></a>
          <a className="button button-quiet" href="/resume.pdf" download>Download CV <Download size={18} /></a>
        </motion.div>
      </div>

      <motion.div className="hero-visual" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .2, duration: .8 }}>
        <div className="hero-rings" />
        <div className="hero-photo-frame">
          <img className="hero-photo" src="/profile-professional.png" alt="Usman Elahi" />
          <span className="hero-photo-glow" />
        </div>

        <motion.div className="floating-code" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <div className="code-dots"><i /><i /><i /></div>
          <pre><span>const</span> developer = {'{'}{"\n"}  creativity: <b>true</b>,{"\n"}  passion: <em>"building"</em>{"\n"}{'}'}</pre>
        </motion.div>

        <div className="hero-identity">
          <span className="identity-icon">&lt;/&gt;</span>
          <span><strong>Usman Elahi</strong><small>Developer & Creator</small></span>
        </div>

        <motion.div className="creative-card" animate={{ y: [0, 7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
          <img src="/hero-visual.png" alt="Creative developer workspace" />
          <span>Creative Developer</span>
        </motion.div>
        <span className="hero-orbit-mark">&lt; / &gt;</span>
      </motion.div>

      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  )
}

