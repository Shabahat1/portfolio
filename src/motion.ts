import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
gsap.registerPlugin(ScrollTrigger)
export const motion = { x: 0, y: 0, travel: 0 }

export function useMedia(query: string) {
  const [matches, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const media = matchMedia(query)
    const update = () => set(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

export function useJourney(reduced: boolean) {
  const [active, set] = useState(0)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main section')]
    const onScroll = () => {
      const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
      document.documentElement.style.setProperty('--progress', String(progress))
      motion.travel = Math.min(1, scrollY / innerHeight)
      let current = 0
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= innerHeight * 0.43) current = i
      })
      set(progress > 0.995 ? sections.length - 1 : current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const lenis =
      !reduced && matchMedia('(pointer:fine)').matches
        ? new Lenis({
            autoRaf: true,
            anchors: true,
            lerp: 0.115,
            prevent: (el) => !!el.closest('dialog'),
          })
        : null
    const ctx = gsap.context(() => {
      if (reduced) return
      gsap.from('.hero-copy > *', {
        opacity: 0,
        y: 22,
        stagger: 0.09,
        duration: 0.75,
        delay: 0.48,
        ease: 'power3.out',
        clearProps: 'all',
      })
      gsap.from('.portrait', {
        opacity: 0,
        scale: 0.91,
        duration: 1.25,
        delay: 0.35,
        ease: 'power2.out',
      })
      gsap.to('.portrait', {
        yPercent: -15,
        rotateY: 15,
        scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'all',
          scrollTrigger: { trigger: el, start: 'top 96%', once: true },
        })
      })
      gsap.utils.toArray<HTMLElement>('.event').forEach((el) => {
        gsap.fromTo(
          el,
          { rotateX: 10, opacity: 0.55 },
          {
            rotateX: 0,
            opacity: 1,
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              end: 'top 68%',
              scrub: true,
              toggleClass: 'lit',
            },
          },
        )
      })
    })
    const cursor = document.querySelector<HTMLElement>('.cursor')!
    const fine = !reduced && matchMedia('(pointer:fine)').matches
    const move = (e: PointerEvent) => {
      motion.x = e.clientX / innerWidth - 0.5
      motion.y = e.clientY / innerHeight - 0.5
      const el = (e.target as HTMLElement).closest('a,button')
      const box = el?.getBoundingClientRect()
      const x = box ? e.clientX * 0.78 + (box.left + box.width / 2) * 0.22 : e.clientX
      const y = box ? e.clientY * 0.78 + (box.top + box.height / 2) * 0.22 : e.clientY
      cursor.classList.toggle('magnetic', !!el)
      gsap.to(cursor, { x, y, opacity: 1, overwrite: true, duration: 0.23, ease: 'power2.out' })
      gsap.to('.halo', { x: motion.x * 26, y: motion.y * 18, overwrite: true, duration: 0.65 })
      gsap.to('.subject', { x: motion.x * 9, y: motion.y * 6, overwrite: true, duration: 0.55 })
    }
    const hide = () => {
      cursor.style.opacity = '0'
    }
    if (fine) {
      window.addEventListener('pointermove', move)
      document.addEventListener('pointerleave', hide)
    }
    return () => {
      ctx.revert()
      lenis?.destroy()
      hide()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
    }
  }, [reduced])
  return active
}
