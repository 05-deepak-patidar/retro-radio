import { AnimatePresence, motion } from 'framer-motion'
import { brand } from '../data/brand'

export function IntroLoader({ visible, onEnter }: { visible: boolean; onEnter: () => void }) {
  return <AnimatePresence>{visible && <motion.div className="intro" exit={{ opacity: 0 }} transition={{ duration: .8 }}>
    <div className="intro__grain" /><motion.div className="intro__content" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
      <div className="intro__cassette" aria-hidden="true"><span /><i /><i /></div>
      <p>{brand.introEstablished}</p><h1><span>{brand.nameLatin}</span> {brand.nameDevanagari}</h1><div className="intro__line" /><h2>{brand.introTagline}</h2>
      <button onClick={onEnter}><strong>{brand.introCtaHindi}</strong><span>{brand.introCtaEnglish}</span></button>
      <small>Best experienced with sound</small>
    </motion.div>
  </motion.div>}</AnimatePresence>
}
