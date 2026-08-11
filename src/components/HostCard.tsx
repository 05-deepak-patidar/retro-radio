import { motion } from 'framer-motion'
import { MessageCircle, Radio } from 'lucide-react'
import { brand } from '../data/brand'

function GitHubIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2" /></svg>
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3" /></svg>
}

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 .01-4.12 2.06 2.06 0 0 1-.01 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
}

const socials = [
  { label: 'X', href: brand.author.x, mark: '𝕏' },
  { label: 'Instagram', href: brand.author.instagram, icon: InstagramIcon },
  { label: 'LinkedIn', href: brand.author.linkedin, icon: LinkedInIcon },
  { label: 'GitHub', href: brand.author.github, icon: GitHubIcon },
]

const initials = brand.author.name.split(' ').map(part => part[0]).join('')

export function HostCard() {
  return <motion.aside className="creator-radio" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .55, delay: .35, ease: [0.22, 1, 0.36, 1] }} aria-label="About the host">
    <div className="creator-radio__topline">
      <span className="creator-radio__status"><i /> On air</span>
      <i className="creator-radio__dial" aria-hidden="true" />
    </div>
    <div className="creator-radio__identity">
      <div><h2>{brand.author.name}</h2><p>Staff Software Engineer<br /><strong>&amp; AI/GenAI Engineer</strong></p></div>
      <div className="creator-radio__avatar" aria-hidden="true">{initials}</div>
    </div>
    <div className="creator-radio__speaker" aria-hidden="true" />
    <a className="creator-radio__support" href={brand.author.linkedin} target="_blank" rel="noreferrer">
      <MessageCircle size={10} /> Say hello
    </a>
    <div className="creator-radio__footer">
      <span><Radio size={10} /> Tune in</span>
      <nav aria-label={`${brand.author.name} on social media`}>
        {socials.map(({ label, href, mark, icon: Icon }) => <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} key={label}>{Icon ? <Icon /> : <b>{mark}</b>}</a>)}
      </nav>
    </div>
  </motion.aside>
}
