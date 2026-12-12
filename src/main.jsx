import React, { useEffect, useState } from 'react'
import { createRoot } from "react-dom/client"
import { ArrowDown, Download, ExternalLink, Globe, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { siCss, siDjango, siExpress, siGit, siGithub, siHtml5, siJavascript, siLeetcode, siMongodb, siMysql, siNodedotjs, siPostman, siPython, siReact, siSqlite, siVercel } from 'simple-icons'
import '@fontsource-variable/space-grotesk'
import './styles.css'
import { projects } from './projects'
import snapshot from './github-snapshot.json'

const github = 'https://github.com/Yamuna052005'
const linkedin = 'https://www.linkedin.com/in/palepogu-yamuna-61945430b/'
const email = 'palepoguyamuna@gmail.com'
const phone = '+919502694672'
const leetcode = 'https://leetcode.com/u/BZujnnDGkS/'
const resumeDriveId = '1bbc-V6NPq-SNwo8EWL3N-HXZJ86ENwnk'
const resume = `https://drive.google.com/file/d/${resumeDriveId}/view?usp=sharing`
const resumeDownload = `https://drive.google.com/uc?export=download&id=${resumeDriveId}`
const links = [['Home', 'home'], ['About Me', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Contact', 'contact']]
const skills = [
  ['JavaScript', siJavascript], ['Python', siPython], ['React', siReact],
  ['HTML5', siHtml5], ['CSS3', siCss], ['Node.js', siNodedotjs], ['Express', siExpress],
  ['Django', siDjango], ['MySQL', siMysql], ['SQLite', siSqlite], ['MongoDB', siMongodb],
]
const tools = [['Git', siGit], ['GitHub', siGithub], ['Postman', siPostman], ['Vercel', siVercel]]

function Github({ size }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"><path d={siGithub.path} fill="currentColor" /></svg>
}
function Linkedin({ size }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M7 10v7m4 0v-7m0 3a3 3 0 0 1 6 0v4" stroke="currentColor" strokeWidth="2" fill="none" /><circle cx="7" cy="7" r="1" fill="currentColor" /></svg>
}

function External({ href, children, className }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

function SectionTitle({ label, children }) {
  return <div className="section-title"><p className="eyebrow">{label}</p><h2>{children}</h2></div>
}
function GitHubActivity() {
  const [days, setDays] = useState(snapshot.days)
  const [stats, setStats] = useState(snapshot.stats)
  const [updated, setUpdated] = useState(snapshot.updated)
  const [targetDate] = useState(() => new Date().toISOString().slice(0, 10))

  useEffect(() => {
    const controller = new AbortController()
    const options = { signal: controller.signal }
    async function read(url) {
      const response = await fetch(url, options)
      if (!response.ok) throw new Error('GitHub data unavailable')
      return response.json()
    }
    read('https://api.github.com/users/Yamuna052005').then(data => {
      if (typeof data.public_repos === 'number') {
        setStats({ repositories: data.public_repos, followers: data.followers, following: data.following })
      }
    }).catch(() => {})
    read('https://github-contributions-api.jogruber.de/v4/Yamuna052005?y=last').then(data => {
      if (Array.isArray(data.contributions) && data.contributions.length) {
        setDays(data.contributions)
        setUpdated(targetDate)
      }
    }).catch(() => {})
    return () => controller.abort()
  }, [targetDate])
  const end = new Date(updated + 'T00:00:00Z')
  const start = new Date(end)
  start.setUTCDate(end.getUTCDate() - 364 - end.getUTCDay())
  const counts = new Map(days.map(day => [day.date, day]))
  const weeks = Array.from({ length: 53 }, (_, week) => Array.from({ length: 7 }, (_, weekday) => {
    const date = new Date(start)
    date.setUTCDate(start.getUTCDate() + week * 7 + weekday)
    const key = date.toISOString().slice(0, 10)
    const day = counts.get(key)
    return { key, count: day?.count ?? 0, level: day?.level ?? 0, future: date > end }
  }))
  const totals = weeks.flat().reduce((sum, day) => sum + (day.future ? 0 : day.count), 0)

  return <div className="activity">
    <div className="activity-heading"><h3><Github size={22} /> GitHub activity</h3><External href={github}>View GitHub profile <ExternalLink size={14} /></External></div>
    <div className="metrics">
      <div><b>{stats.repositories}</b><span>Public repositories</span></div>
      <div><b>{stats.followers}</b><span>Followers</span></div>
      <div><b>{totals}</b><span>Contributions across 53 weeks</span></div>
    </div>
     <div className="calendar-scroll" tabIndex={0} aria-label="Scrollable GitHub contribution calendar">
      <div className="calendar" role="img" aria-label={totals + ' contributions across 53 weeks ending ' + updated}>
        {weeks.map(week => <div className="calendar-week" key={week[0].key}>{week.map(day =>
          <span key={day.key} className={'cell level-' + day.level + (day.future ? ' future' : '')} title={day.future ? undefined : day.key + ' · ' + day.count + ' contributions'} />)}</div>)}
      </div>
    </div>
    <div className="calendar-footer"><span>53 weeks through {new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' }).format(end)}</span><div>Less {Array.from({length: 5}, (_, level) => <span key={level} className={'cell level-' + level} />)} More</div></div>
  </div>
}
function Contact() {
  const [draft, setDraft] = useState('')
  function prepareEmail(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent('Portfolio enquiry from ' + String(data.get('name')))
    const body = encodeURIComponent(String(data.get('message')) + '\n\nFrom ' + String(data.get('name')) + '\nReply to ' + String(data.get('email')))
    const url = 'mailto:' + email + '?subject=' + subject + '&body=' + body
    setDraft(url)
    window.location.href = url
  }
 return <section id="contact" className="contact-band"><div className="section contact wrap" data-reveal>
    <div>
      <SectionTitle label="CONTACT">Let’s connect</SectionTitle>
      <p>I’m interested in full-stack and frontend development opportunities.</p>
      <div className="contact-links">
        <a href={'mailto:' + email}><Mail size={18} />{email}</a>
        <a href={'tel:' + phone}><Phone size={18} />+91 95026 94672</a>
        <External href={linkedin}><Linkedin size={18} />LinkedIn</External>
        <External href={github}><Github size={18} />GitHub</External>
        <External href={leetcode}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path d={siLeetcode.path} fill="currentColor" /></svg>LeetCode</External>
      </div>
    </div>
    <form onSubmit={prepareEmail} className="contact-form">
      <div className="fields"><label>Name<input name="name" autoComplete="name" required maxLength={100} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label></div>
      <label>Message<textarea name="message" rows={5} required maxLength={1500} /></label>
      <button className="button primary" type="submit"><Mail size={17} /> Open email draft</button>
      <p className="form-note" role="status">{draft ? <>Your draft is ready to send in your email app. <a href={draft}>Open it again</a>.</> : 'Opens your email app with the message filled in.'}</p>
    </form>
  </div></section>
}
function App() {
  const [menu, setMenu] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in-view')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])
return <>
    <a href="#home" className="skip">Skip to content</a>
    <header className="header"><div className="wrap nav-wrap">
      <a className="brand" href="#home" aria-label="Palepogu Yamuna home">Yamuna</a>
      <button type="button" className="menu-toggle" aria-expanded={menu} aria-controls="navigation" aria-label={menu ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation">{links.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}<External className="nav-resume" href={resume}>Resume <ExternalLink size={14} /></External></nav>
    </div></header>
    <main>
      <section id="home" className="hero-band"><div className="hero wrap">
        <div className="hero-text">
          <p className="eyebrow hero-kicker"><span /> HELLO, I’M</p>
          <p className="hero-name">Palepogu Yamuna</p>
          <h1>Full-stack<br />developer</h1>
          <p className="intro">I’m a full-stack developer based in Hyderabad with 300+ hours of hands-on coding. I’ve built a warehouse inventory system with stock validation and an editorial workspace for researching sources and reviewing drafts.</p>
          <div className="buttons"><External className="button primary" href={resume}>View Resume <ExternalLink size={16} /></External><External className="button outline" href={resumeDownload}><Download size={17} /> Download Resume</External></div>
          <a className="work-link" href="#projects"><ArrowDown size={16} /> Explore my work</a>
        </div>
        <figure className="hero-portrait">
          <img src="/media/yamuna.jpg" alt="Palepogu Yamuna" width="1200" height="1200" fetchPriority="high" />
          <figcaption><MapPin size={16} aria-hidden="true" /> Hyderabad, India</figcaption>
        </figure>
      </div></section>
      <section id="about" className="section about wrap">
        <div data-reveal><SectionTitle label="BACKGROUND">About me</SectionTitle><p>I build full-stack web applications with React, JavaScript, Python, and SQL. My projects cover responsive interfaces, authentication, inventory management, and editorial research.</p><p>My internships at ExcelR and Edunet Foundation gave me hands-on experience in full-stack Java development and applied machine learning.</p></div>
        <div className="education" data-reveal><h3>Education</h3><ol>
          <li><span>2022–2026</span><h4>B.Tech, Computer Science and Engineering</h4><p>Sri Padmavati Mahila Visvavidyalayam, Tirupati</p><p className="grade">8.6 / 10 CGPA</p></li>
          <li><span>2020–2022</span><h4>Intermediate, MPC</h4><p>Kasturba Gandhi Balika Vidyalayam &amp; Jr. College, Chinnaganjam</p><p className="grade">94%</p></li>
        </ol></div>
        </section>
      <section className="section wrap" id="experience">
        <div data-reveal><SectionTitle label="EXPERIENCE">Internships</SectionTitle></div>
        <div className="resume-grid">
          <article className="resume-card" data-reveal><p className="eyebrow">Dec 2025 – Apr 2026</p><h3>AI &amp; Machine Learning Intern</h3><p className="resume-org">Edunet Foundation</p><p>Worked with Python on data preprocessing, exploratory analysis, and model development through hands-on projects.</p></article>
          <article className="resume-card" data-reveal><p className="eyebrow">May – Jul 2025</p><h3>Full Stack Java Trainee</h3><p className="resume-org">ExcelR</p><p>Built responsive web pages, implemented form validation, and connected frontend and backend components using MVC.</p></article>
        </div>
      </section>
      <section className="section wrap" id="skills" data-reveal>
        <SectionTitle label="SKILLS & TOOLS">Skills and tools</SectionTitle>
        {([['Technical skills', skills], ['Tools', tools]]).map(([label, items]) => <div className="skill-group" key={label}><h3>{label}</h3><ul className="skill-list">{items.map(([name, icon]) => <li key={name}><span className="skill-icon" style={{ "--logo-color": "#" + icon.hex, "--logo-surface": "#" + icon.hex + "1A" }}><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon.path} fill="currentColor" /></svg></span>{name}</li>)}</ul></div>)}
      </section>
      <section className="section wrap" id="projects">
        <div data-reveal><SectionTitle label="PROJECTS">Projects</SectionTitle></div>
        <div className="project-grid" id="project-list" data-reveal>{projects.slice(0, expanded ? projects.length : 3).map(project => <article className="project" key={project.key}>
          <img className="cover" src={'/media/' + project.key + '.webp'} alt={'Illustrated project cover for ' + project.title} loading="lazy" width="960" height="540" />
          <div className="project-body"><p className="eyebrow">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><ul className="stack">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
            <div className="project-links"><External className="button outline" href={project.repo}><Github size={16} /> GitHub</External><External className="button outline" href={project.demo}><Globe size={16} /> Live Demo</External></div>
          </div>
        </article>)}</div>
        <button className="button outline more" type="button" aria-expanded={expanded} aria-controls="project-list" onClick={() => setExpanded(!expanded)}>{expanded ? 'View fewer projects' : 'View more projects'}</button>
        <GitHubActivity />
      </section>
      <section className="section wrap" id="credentials">
        <div data-reveal><SectionTitle label="CERTIFICATIONS">Professional credentials</SectionTitle></div>
        <div className="resume-grid credential-grid" data-reveal>
          <article className="resume-card"><h3>Artificial Intelligence Fundamentals</h3><p className="resume-org">IBM SkillsBuild</p></article>
          <article className="resume-card"><h3>Data Analytics with Python</h3><p className="resume-org">NPTEL</p></article>
          <article className="resume-card"><h3>Artificial Intelligence and Machine Learning</h3><p className="resume-org">Edunet Foundation in collaboration with Microsoft</p></article>
        </div>
      </section>
      <Contact />
    </main>
    <footer className="footer"><div className="wrap footer-inner"><span>Palepogu Yamuna</span><a href="#home">Back to top</a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
