'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const CafeMotion: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Hero entrance choreography
      const heroItems = el.querySelectorAll('[data-hero-stagger]')
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          },
        )
      }

      // Gentle hero photograph parallax on scroll
      const heroImg = el.querySelector('[data-hero-parallax]')
      if (heroImg) {
        gsap.to(heroImg, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroImg.parentElement,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      // Scroll-triggered editorial section reveals
      el.querySelectorAll('[data-reveal]').forEach((node) => {
        gsap.fromTo(
          node,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: node,
              start: 'top 86%',
              once: true,
            },
          },
        )
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return <div ref={rootRef}>{children}</div>
}
