import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import './Projects.css'

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section__inner">
        <span className="eyebrow">Projects</span>
        <h2 className="section__title">Selected work, newest first.</h2>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects