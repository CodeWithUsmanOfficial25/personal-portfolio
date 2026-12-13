function About() {
  return (
    <section className="content-section" id="about">
      <div className="section-container">
        <SectionHeading
          number="01"
          label="ABOUT ME"
          title="More than just"
          accent="code."
          description="A little about the developer behind the screen."
        />

        <div className="about-grid">
          <Reveal className="about-copy">
            <span className="small-red-label">
              HELLO, I'M USMAN ELAHI.
            </span>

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