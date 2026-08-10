import { site } from '../data/site'
import { ProjectGrid } from './ProjectGrid'

export function SoftwareSection() {
  const projects = site.projects.filter((p) => p.category === 'software')
  const { software } = site.sections

  return (
    <ProjectGrid
      id="software"
      label={software.label}
      title={software.title}
      lead={software.lead}
      projects={projects}
    />
  )
}
