import type { ProjectVisualId } from '../data'
import styles from './ProjectVisual.module.css'

interface ProjectVisualProps {
  id: ProjectVisualId
  title: string
}

/** Conceptual diagram for a project. These are illustrations, not product screenshots. */
export function ProjectVisual({ id, title }: ProjectVisualProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.canvas} aria-hidden="true">
        {id === 'analytics' && <AnalyticsVisual />}
        {id === 'emr' && <EmrVisual />}
        {id === 'mental-health' && <MentalHealthVisual />}
        {id === 'mindbridge' && <MindBridgeVisual />}
        {id === 'nft' && <NftVisual />}
      </div>
      <figcaption className={styles.caption}>Conceptual illustration for {title}</figcaption>
    </figure>
  )
}

function AnalyticsVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="18" y="22" width="284" height="136" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="36" y="108" width="28" height="32" fill="#a65d45" />
      <rect x="76" y="86" width="28" height="54" fill="#c9b8a8" />
      <rect x="116" y="68" width="28" height="72" fill="#a65d45" />
      <rect x="156" y="94" width="28" height="46" fill="#c9b8a8" />
      <rect x="196" y="54" width="28" height="86" fill="#a65d45" />
      <polyline
        points="42,78 90,62 130,70 170,48 214,40 268,52"
        fill="none"
        stroke="var(--text)"
        strokeWidth="2"
      />
    </svg>
  )
}

function EmrVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="24" y="28" width="120" height="124" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="40" y="46" width="88" height="10" rx="2" fill="#a65d45" />
      <rect x="40" y="68" width="72" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="40" y="86" width="80" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="40" y="104" width="64" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="160" y="28" width="136" height="56" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="176" y="46" width="70" height="8" rx="2" fill="#a65d45" />
      <rect x="176" y="62" width="96" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="160" y="96" width="136" height="56" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="176" y="114" width="78" height="8" rx="2" fill="#a65d45" />
      <rect x="176" y="130" width="90" height="8" rx="2" fill="var(--band-ash)" />
    </svg>
  )
}

function MentalHealthVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="28" y="30" width="264" height="120" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <circle cx="92" cy="90" r="34" fill="none" stroke="#a65d45" strokeWidth="10" />
      <circle cx="92" cy="90" r="34" fill="none" stroke="#c9b8a8" strokeWidth="10" strokeDasharray="70 144" />
      <rect x="150" y="58" width="112" height="10" rx="2" fill="#a65d45" />
      <rect x="150" y="80" width="92" height="10" rx="2" fill="#c9b8a8" />
      <rect x="150" y="102" width="104" height="10" rx="2" fill="var(--band-ash)" />
    </svg>
  )
}

function MindBridgeVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="46" y="48" width="70" height="108" rx="10" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="58" y="64" width="46" height="68" rx="3" fill="var(--band-ash)" />
      <rect x="148" y="58" width="126" height="64" rx="18" fill="var(--surface)" stroke="#a65d45" strokeWidth="2" />
      <circle cx="186" cy="90" r="16" fill="var(--band-ash)" />
      <circle cx="236" cy="90" r="16" fill="var(--band-ash)" />
      <path d="M168 128h86" stroke="#c9b8a8" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

function NftVisual() {
  return (
    <svg viewBox="0 0 320 180" className={styles.svg}>
      <rect x="28" y="34" width="170" height="112" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="28" y="34" width="170" height="22" fill="#a65d45" />
      <rect x="44" y="70" width="90" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="44" y="88" width="120" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="44" y="106" width="76" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="214" y="54" width="78" height="92" rx="4" fill="var(--surface)" stroke="#c9b8a8" />
      <rect x="228" y="72" width="50" height="8" rx="2" fill="#a65d45" />
      <rect x="228" y="90" width="42" height="8" rx="2" fill="var(--band-ash)" />
      <rect x="228" y="108" width="48" height="8" rx="2" fill="var(--band-ash)" />
    </svg>
  )
}
