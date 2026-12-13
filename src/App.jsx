import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown, Code2, Layers, Terminal, Globe, Mail, ExternalLink } from 'lucide-react'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Hero from './sections/Hero'
import { usePortfolioData } from './hooks/usePortfolioData'

const iconMap = { Code2, Terminal, Layers, Globe }

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function Heading({ number, label, title, accent, description }) {
  return (
    <Reveal className="section-heading">
      <span className="section-kicker">{number} / {label}</span>
      <h2>{title} <span>{accent}</span></h2>
      {description && <p>{description}</p>}
    </Reveal>
  )
}

function About() {
  return (
    <section className="content-section about-section" id="about">
      <div className="section-container">
        <Heading
          number="01"
          label="ABOUT ME"
          title="More than just"
          accent="code."
          description="A little about the developer behind the screen."
        />
        <div className="about-grid">
          <Reveal className="about-copy">
            <span className="small-red-label">HELLO, I'M USMAN ELAHI.</span>
            <p className="about-lead">
              I'm a Computer Science student aspiring to become a
              DevOps & Cloud + AI Engineer, with a strong interest
              in Full Stack Development and SaaS engineering.
            </p>
            <p>
              I build modern web applications using JavaScript,
              React.js, Node.js and other web technologies.
              I enjoy turning practical problems into useful
              digital products.
            </p>
            <p>
              My backend development internship introduced me
              to REST APIs, databases, authentication and
              server-side development. I'm also expanding my
              knowledge of Linux, networking, cloud technologies,
              DevOps and AI automation.
            </p>
            <a className="text-link" href="/resume.pdf" download>
              Download my resume <ArrowUpRight size={16} />
            </a>
          </Reveal>
          <Reveal className="profile-panel">
            <div className="profile-frame">
              <img
                src="/profile-professional.png"
                alt="Usman Elahi"
                onError={event => {
                  event.currentTarget.style.display = 'none'
                }}
              />
              <span className="profile-initial">U<span>.</span></span>
            </div>
            <div className="profile-caption">
              <span>BASED IN PAKISTAN</span>
              <strong>Building. Learning. Improving.</strong>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
function Skills({ skills = [] }) {
  return (
    <section className="content-section skills-section" id="skills">
      <div className="section-container">
        <Heading
          number="02"
          label="MY TOOLKIT"
          title="Skills &"
          accent="technologies."
          description="Technologies and tools I use while building digital products."
        />
        <div className="skills-grid">
          {skills.map((group, index) => {
            const Icon = iconMap[group.icon] || Code2
            return (
              <Reveal className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span>0{index + 1}</span>
                  <Icon size={23} />
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map(item => <span key={item}>{item}</span>)}
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Projects({ projects = [] }) {
  return (
    <section className="content-section projects-section" id="projects">
      <div className="section-container">
        <Heading
          number="03"
          label="SELECTED WORK"
          title="Ideas turned into"
          accent="projects."
          description="Real-world JavaScript projects focused on practical problems and thoughtful interfaces."
        />
        <div className="projects-grid">
          {projects.map(project => (
            <Reveal className="project-card" key={project.number}>
              <a
                className="project-card-hit-area"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title} on GitHub`}
              >
              <div className="project-art">
                <span className="project-art-number">{project.number}</span>
                <div className="project-art-symbol">{"</>"}</div>
                <span className="project-art-type">{project.type}</span>
                <div className="project-art-orbit" />
              </div>
              <div className="project-info">
                <div className="project-heading-row">
                  <h3>{project.title}</h3>
                  <ArrowUpRight size={20} />
                </div>
                <p>{project.description}</p>
                <div className="skill-tags">
                  {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <span className="project-link">
                  View on GitHub <ExternalLink size={15} />
                </span>
              </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="projects-more">
          <a className="secondary-button" href="https://github.com/CodeWithUsmanOfficial25" target="_blank" rel="noreferrer">
            Explore all projects <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="content-section experience-section" id="experience">
      <div className="section-container">
        <Heading
          number="04"
          label="MY JOURNEY"
          title="Experience &"
          accent="education."
          description="A journey of learning, practical work and continuous development."
        />
        <div className="timeline">
          <Reveal className="timeline-item">
            <div className="timeline-date">NOV 26 2026 â€” PRESENT</div>
            <div className="timeline-content">
              <span className="timeline-type">PROFESSIONAL EXPERIENCE</span>
              <h3>B2B SaaS Full Stack Developer</h3>
              <h4>Big Brains Â· Remote</h4>
              <p>
                Started working on a B2B SaaS product, currently focusing
                on research, understanding business requirements and
                planning the application workflow.
              </p>
              <div className="skill-tags">
                {['Full Stack Development', 'B2B SaaS', 'Product Research', 'Application Planning'].map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </Reveal>
          <Reveal className="timeline-item">
            <div className="timeline-date">SEP 2026 â€” NOV 2026</div>
            <div className="timeline-content">
              <span className="timeline-type">PROFESSIONAL EXPERIENCE</span>
              <h3>Backend Developer Intern</h3>
              <h4>Appverse Technologies Â· Remote</h4>
              <p>
                Completed a six-week internship working with Node.js,
                Express.js, MongoDB, MySQL and JWT authentication.
                Practiced REST API development, CRUD operations,
                middleware, validation, error handling and API testing
                using Postman.
              </p>
              <div className="skill-tags">
                {['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'JWT', 'Postman'].map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </Reveal>
          <Reveal className="timeline-item">
            <div className="timeline-date">CURRENT</div>
            <div className="timeline-content">
              <span className="timeline-type">EDUCATION</span>
              <h3>BS Computer Science</h3>
              <h4>University of Sargodha</h4>
              <p>
                Currently pursuing a Bachelor's degree in Computer Science,
                developing foundations in programming, software development
                and computer science concepts.
              </p>
            </div>
          </Reveal>
          <Reveal className="timeline-item">
            <div className="timeline-date">2022 â€” 2024</div>
            <div className="timeline-content">
              <span className="timeline-type">EDUCATION</span>
              <h3>FSc Pre-Medical</h3>
              <h4>Completed Â· A+ Grade</h4>
              <p>Completed intermediate education before beginning my Computer Science journey.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Services({ services = [] }) {
  return (
    <section className="content-section services-section" id="services">
      <div className="section-container">
        <Heading
          number="05"
          label="WHAT I CAN DO"
          title="Let's build something"
          accent="great."
          description="Development support for personal projects, startups and businesses."
        />
        <div className="services-grid">
          {services.map(service => (
            <Reveal className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ArrowUpRight className="service-arrow" size={22} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="content-section contact-section" id="contact">
      <div className="section-container">
        <Reveal className="contact-panel">
          <span className="section-kicker">06 / GET IN TOUCH</span>
          <p className="contact-pretitle">HAVE A PROJECT IN MIND?</p>
          <h2>Let's create something <span>meaningful.</span></h2>
          <p className="contact-description">
            Have an opportunity, collaboration or project idea?
            Let's connect and discuss how we can bring it to life.
          </p>
          <a className="button button-primary contact-button" href="https://mail.google.com/mail/?view=cm&fs=1&to=usmanaisolutions1234@gmail.com&su=Portfolio%20Inquiry" target="_blank" rel="noreferrer">
            Start a conversation <ArrowUpRight size={18} />
          </a>
          <a className="contact-email" href="mailto:usmanaisolutions1234@gmail.com">
            usmanaisolutions1234@gmail.com
          </a>
          <div className="contact-socials">
            <a href="https://github.com/CodeWithUsmanOfficial25" target="_blank" rel="noreferrer"><svg className="social-mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.24-5.11 5.52.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg> GitHub</a>
            <a href="https://www.linkedin.com/in/ch-usman-elahi-63a66a372/" target="_blank" rel="noreferrer"><svg className="social-mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5.2 3.2a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.64h.05A3.95 3.95 0 0 1 16.7 8.7c3.9 0 4.6 2.57 4.6 5.9V21h-3.8v-5.68c0-1.36-.02-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3V21H9.5V9Z"/></svg> LinkedIn</a>
            <a href="mailto:usmanaisolutions1234@gmail.com"><Mail size={17} /> Email</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a href="#home" className="footer-brand">USMAN<span>.</span></a>
      <p>Designed & built with purpose. Â© {new Date().getFullYear()} Usman Elahi</p>
      <a href="#home" className="back-top">BACK TO TOP ?</a>
    </footer>
  )
}

export default function App() {
  const { skills, projects, services } = usePortfolioData()

  return (
    <>
      <Navbar />
      <Cursor />
      <main>
        <Hero />
        <About />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Experience />
        <Services services={services} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}






