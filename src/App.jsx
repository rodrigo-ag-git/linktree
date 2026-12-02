import { profile, projects, socialLinks } from './data.js'
import { LinkedInIcon, MailIcon, ExternalLinkIcon, ShieldIcon } from './Icons.jsx'

const iconMap = {
  linkedin: LinkedInIcon,
  mail: MailIcon,
}

function App() {
  return (
    <main className="page">
      <header className="header reveal" style={{ '--i': 0 }}>
        <div className="avatar-ring">
          <img
            className="avatar"
            src={profile.avatarUrl}
            alt={profile.name}
            width={104}
            height={104}
            decoding="async"
          />
        </div>
        <h1 className="name">{profile.name}</h1>
        <span className="role-badge">
          <ShieldIcon width={14} height={14} aria-hidden="true" />
          {profile.role}
        </span>
        <p className="bio">{profile.bio}</p>
      </header>

      <section aria-labelledby="projetos-title" className="section">
        <h2 id="projetos-title" className="section-label reveal" style={{ '--i': 1 }}>
          Projetos
        </h2>
        <ul className="bento projects-grid" role="list">
          {projects.map((project, index) => (
            <li key={project.name} className="bento-item reveal" style={{ '--i': index + 2 }}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card project-card"
              >
                <div className="project-card-head">
                  <h3 className="project-name">{project.name}</h3>
                  <span className="card-arrow" aria-hidden="true">
                    <ExternalLinkIcon width={16} height={16} />
                  </span>
                </div>
                <p className="project-desc">{project.description}</p>
                <span className="project-host">{project.url.replace(/^https?:\/\//, '')}</span>
                {project.demo && (
                  <div className="demo-box">
                    <p className="demo-title">Acesso de demonstração</p>
                    <dl className="demo-list">
                      <div className="demo-row">
                        <dt>e-mail</dt>
                        <dd>{project.demo.email}</dd>
                      </div>
                      <div className="demo-row">
                        <dt>senha</dt>
                        <dd>{project.demo.password}</dd>
                      </div>
                    </dl>
                  </div>
                )}
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contato-title" className="section">
        <h2
          id="contato-title"
          className="section-label reveal"
          style={{ '--i': projects.length + 2 }}
        >
          Contato
        </h2>
        <ul className="bento" role="list">
          {socialLinks.map((link, index) => {
            const Icon = iconMap[link.icon]
            const isMail = link.url.startsWith('mailto:')
            return (
              <li
                key={link.label}
                className="bento-item reveal"
                style={{ '--i': projects.length + 3 + index }}
              >
                <a
                  href={link.url}
                  target={isMail ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="card link-card"
                >
                  <span className="link-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="link-label">{link.label}</span>
                  {!isMail && <span className="sr-only"> (abre em nova aba)</span>}
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  )
}

export default App
