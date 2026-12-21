import { personalProjects, projects } from '../data'
import { ProjectPages } from './ProjectPages'
import styles from './Projects.module.css'

export function Projects() {
  return (
    <>
      <section id="projects" className={`${styles.section} band band--ivory`} aria-labelledby="projects-title">
        <div className={styles.inner}>
          <header className={`${styles.header} reveal`}>
            <span className="section__label">Projects</span>
            <h2 id="projects-title" className="section__title">
              Selected work
            </h2>
            <p className="section__lead">
              Professional, academic and internship contributions. Where a project cannot be shared
              publicly, the card describes my role without exposing confidential product details.
            </p>
          </header>

          <ProjectPages projects={projects} label="Selected work" />
        </div>
      </section>

      <section
        id="personal-projects"
        className={`${styles.section} band band--mocha`}
        aria-labelledby="personal-projects-title"
      >
        <div className={styles.inner}>
          <header className={`${styles.header} reveal`}>
            <span className="section__label">Personal projects</span>
            <h2 id="personal-projects-title" className="section__title">
              Personal projects
            </h2>
            <p className="section__lead">
              Independent work outside professional and internship roles.
            </p>
          </header>

          <ProjectPages projects={personalProjects} label="Personal projects" />
        </div>
      </section>
    </>
  )
}
