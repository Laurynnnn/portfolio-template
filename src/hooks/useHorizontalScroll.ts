import { useRef } from 'react'

/** Scrolls a horizontal track by roughly one viewport width. */
export function useHorizontalScroll() {
  const ref = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    const track = ref.current
    if (!track) return
    const amount = Math.max(track.clientWidth * 0.82, 280)
    track.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    })
  }

  return {
    ref,
    scrollLeft: () => scroll('left'),
    scrollRight: () => scroll('right'),
  }
}
