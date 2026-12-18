import { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
gsap.registerPlugin(ScrollTrigger)
export const cinematic = import.meta.env.VITE_CINEMATIC === 'true'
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
    const sections = [...document.querySelectorAll<HTMLElement>('main section')]
    const bar = document.querySelector<HTMLElement>('.progress')!
    const nativeProgress = CSS.supports('animation-timeline: scroll()') && !reduced
    let starts: number[] = []
    let height = 0,
      maxScroll = 1,
      previous = -1
    // Measure only when layout changes. Scroll events should never force layout.
    const onScroll = () => {
      const y = Math.max(0, window.scrollY)
      const progress = Math.min(1, y / maxScroll)
      if (!nativeProgress) bar.style.transform = 'scaleX(' + progress + ')'
      motion.travel = Math.min(1, y / height)
      let current = 0
      while (current + 1 < starts.length && y >= starts[current + 1]) current++
      if (progress > 0.995) current = sections.length - 1
      if (current !== previous) {
        set(current)
        previous = current
      }
    }
    const measure = () => {
      height = Math.max(1, window.innerHeight)
      maxScroll = Math.max(1, document.documentElement.scrollHeight - height)
      starts = sections.map((s) => s.getBoundingClientRect().top + scrollY - height * 0.43)
      onScroll()
    }
    measure()
    const hero = sections[0]
    const visibility = new IntersectionObserver(([entry]) => {
      hero.classList.toggle('paused', !entry.isIntersecting)
    })
    visibility.observe(hero)
    const observer = new ResizeObserver(measure)
    sections.forEach((s) => observer.observe(s))
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    // Keep the wheel and touch path in the browser compositor by default.
    const lenis =
      cinematic && !reduced && matchMedia('(pointer:fine)').matches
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
    })
    // Reveal with compositor-friendly keyframes. A timeline entry stops moving
    // once it has entered, so its text stays sharp while reading.
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const target = entry.target as HTMLElement
          target.classList.add('lit')
          if (!reduced && entry.boundingClientRect.top > 0) {
            target.animate(
              [
                {
                  transform: target.classList.contains('event')
                    ? 'translateY(14px) rotateX(5deg)'
                    : 'translateY(14px)',
                  opacity: 0.65,
                },
                { transform: 'none', opacity: 1 },
              ],
              { duration: 320, easing: 'ease-out' },
            )
          }
          reveal.unobserve(target)
        }
      },
      { rootMargin: '0px 0px 48px' },
    )
    document.querySelectorAll('[data-reveal],.event').forEach((el) => reveal.observe(el))
    const cursor = document.querySelector<HTMLElement>('.cursor')!
    const fine = !reduced && matchMedia('(pointer:fine)').matches
    const halo = document.querySelector<SVGElement>('.halo')!
    const subject = document.querySelector<HTMLElement>('.subject')!
    const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.09, ease: 'power2.out' })
    const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.09, ease: 'power2.out' })
    const heroX = gsap.quickTo(halo, 'x', { duration: 0.33 })
    const heroY = gsap.quickTo(halo, 'y', { duration: 0.33 })
    const photoX = gsap.quickTo(subject, 'x', { duration: 0.26 })
    const photoY = gsap.quickTo(subject, 'y', { duration: 0.26 })
    let pointerFrame = 0,
      latest: PointerEvent
    const renderPointer = () => {
      pointerFrame = 0
      const e = latest
      const el = e.target instanceof Element ? e.target.closest('a,button') : null
      const box = el?.getBoundingClientRect()
      const width = window.innerWidth
      motion.x = e.clientX / width - 0.5
      motion.y = e.clientY / height - 0.5
      cursor.classList.toggle('magnetic', !!el)
      cursor.style.opacity = '1'
      cursorX(box ? e.clientX * 0.78 + (box.left + box.width / 2) * 0.22 : e.clientX)
      cursorY(box ? e.clientY * 0.78 + (box.top + box.height / 2) * 0.22 : e.clientY)
      if (motion.travel < 1) {
        heroX(motion.x * 26)
        heroY(motion.y * 18)
        photoX(motion.x * 9)
        photoY(motion.y * 6)
      }
    }
    const move = (e: PointerEvent) => {
      latest = e
      if (!pointerFrame) pointerFrame = requestAnimationFrame(renderPointer)
    }
    const hide = () => {
      cancelAnimationFrame(pointerFrame)
      pointerFrame = 0
      cursor.style.opacity = '0'
    }
    if (fine) {
      window.addEventListener('pointermove', move)
      document.addEventListener('pointerleave', hide)
    }
    return () => {
      visibility.disconnect()
      hero.classList.remove('paused')
      observer.disconnect()
      reveal.disconnect()
      bar.style.removeProperty('transform')
      for (const fn of [cursorX, cursorY, heroX, heroY, photoX, photoY]) fn.tween.kill()
      ctx.revert()
      lenis?.destroy()
      hide()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
    }
  }, [reduced])
  return active
}
