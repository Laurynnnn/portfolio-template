import { site } from '../data/site'
import { ProjectCarousel } from './ProjectCarousel'

export function DataSection() {
  const projects = site.projects.filter((p) => p.category === 'data')
  const { data } = site.sections

  return (
    <ProjectCarousel
      id="data"
      label={data.label}
      title={data.title}
      lead={data.lead}
      projects={projects}
      tone="dark"
    />
  )
}
