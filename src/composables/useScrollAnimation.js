import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from '@studio-freight/lenis'

gsap.registerPlugin(ScrollTrigger)

export function useScrollAnimation() {
  let lenis
  let resizeHandler = null

  function initLenis() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || lenis) return

    lenis = new Lenis({
      duration: 0.72,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.1,
      wheelMultiplier: 0.9,
      mouseMultiplier: 0.9,
      infinite: false
    })
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ScrollTrigger.update)

    const progressBar = document.getElementById('scroll-progress-bar')
    if (progressBar) {
      const setWidth = gsap.quickTo(progressBar, 'width', { duration: 0.2, ease: 'power1.out' })
      lenis.on('scroll', ({ scroll, limit }) => {
        setWidth((limit > 0 ? (scroll / limit) * 100 : 0) + '%')
      })
    }

    const navbar = document.getElementById('navbar')
    if (navbar) {
      lenis.on('scroll', ({ scroll }) => navbar.classList.toggle('scrolled', scroll > 60))
    }
    lenis.on('scroll', updateActiveLink)

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute('href'))
        if (!target) return
        lenis.scrollTo(target, {
          offset: -80,
          duration: 0.9,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        })
        const navLinks = document.getElementById('nav-links')
        if (navLinks && navLinks.classList.contains('open')) toggleMobileMenu(false)
      })
    })
  }

  function updateActiveLink() {
    const scrollY = window.scrollY || window.pageYOffset
    document.querySelectorAll('section[id]').forEach((section) => {
      const offsetTop = section.getBoundingClientRect().top + scrollY - 120
      const offsetBottom = offsetTop + section.offsetHeight
      if (scrollY >= offsetTop && scrollY < offsetBottom) {
        document.querySelectorAll('.nav-link[data-section]').forEach((l) => l.classList.remove('active'))
        document.querySelector(`.nav-link[data-section="${section.id}"]`)?.classList.add('active')
      }
    })
  }

  function initCustomCursor() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const customCursor = document.getElementById('custom-cursor')
    const cursorFollower = document.getElementById('cursor-follower')
    if (!customCursor || !cursorFollower || reduceMotion) return

    let curX = window.innerWidth / 2, curY = window.innerHeight / 2
    let folX = curX, folY = curY
    gsap.set(cursorFollower, { xPercent: -50, yPercent: -50 })

    document.addEventListener('mousemove', (e) => {
      curX = e.clientX
      curY = e.clientY
      gsap.set(customCursor, { x: curX, y: curY })
    }, { passive: true })

    const followCursor = () => {
      folX += (curX - folX) * 0.12
      folY += (curY - folY) * 0.12
      gsap.set(cursorFollower, { x: folX, y: folY })
      requestAnimationFrame(followCursor)
    }
    followCursor()

    document.querySelectorAll('a, button, .btn, input, textarea, .project-row, [data-cursor-text]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        customCursor.classList.add('hover')
        cursorFollower.classList.add('hover')
        const text = el.getAttribute('data-cursor-text')
        if (text) {
          cursorFollower.classList.add('has-text')
          cursorFollower.setAttribute('data-text', text)
        }
      })
      el.addEventListener('mouseleave', () => {
        customCursor.classList.remove('hover')
        cursorFollower.classList.remove('hover', 'has-text')
        cursorFollower.removeAttribute('data-text')
      })
    })
  }

  function toggleMobileMenu(force) {
    const hamburger = document.getElementById('hamburger')
    const overlay = document.getElementById('mobile-overlay')
    if (!hamburger || !overlay) return
    const isOpen = force !== undefined ? force : !hamburger.classList.contains('active')
    hamburger.classList.toggle('active', isOpen)
    overlay.classList.toggle('open', isOpen)

    if (isOpen) {
      if (!overlay.querySelector('.mobile-nav-links')) {
        const mobileLinks = document.createElement('div')
        mobileLinks.className = 'mobile-nav-links'
        mobileLinks.innerHTML = `
          <a href="#about" class="mobile-nav-link">About</a>
          <a href="#tech-stack" class="mobile-nav-link">Services</a>
          <a href="#projects" class="mobile-nav-link">Works</a>
          <a href="#contact" class="mobile-nav-link">Contact</a>
          <a href="#contact" class="btn btn-primary" style="margin-top:20px;justify-content:center;">HIRE ME</a>`
        overlay.appendChild(mobileLinks)
        overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMobileMenu(false)))
      }
      gsap.fromTo(
        overlay.querySelector('.mobile-nav-links').children,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out' }
      )
    }
  }

  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger')
    const overlay = document.getElementById('mobile-overlay')
    if (!hamburger) return
    hamburger.addEventListener('click', () => toggleMobileMenu())
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) toggleMobileMenu(false)
    })
  }

  function initMagneticButtons() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.querySelectorAll('.btn-primary, .btn-outline').forEach((btn) => {
      btn.style.willChange = 'transform'
      const setX = gsap.quickTo(btn, 'x', { duration: 0.18, ease: 'power3.out' })
      const setY = gsap.quickTo(btn, 'y', { duration: 0.18, ease: 'power3.out' })
      btn.addEventListener('mousemove', function (e) {
        const rect = this.getBoundingClientRect()
        setX((e.clientX - (rect.left + rect.width / 2)) * 0.12)
        setY((e.clientY - (rect.top + rect.height / 2)) * 0.12)
      }, { passive: true })
      btn.addEventListener('mouseleave', function () {
        gsap.to(this, { x: 0, y: 0, duration: 0.28, ease: 'power3.out' })
      })
    })
  }

  function attachTilt(selector, strength, dur) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.querySelectorAll(selector).forEach((el) => {
      el.style.willChange = 'transform'
      el.style.transformPerspective = '800px'
      const setRX = gsap.quickTo(el, 'rotateX', { duration: dur, ease: 'power3.out' })
      const setRY = gsap.quickTo(el, 'rotateY', { duration: dur, ease: 'power3.out' })
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect()
        const cx = rect.width / 2, cy = rect.height / 2
        setRX(((e.clientY - rect.top - cy) / cy) * -strength)
        setRY(((e.clientX - rect.left - cx) / cx) * strength)
      }, { passive: true })
      el.addEventListener('mouseleave', () => { setRX(0); setRY(0) })
    })
  }

  function initHeroTilt() {
    const profileWrapper = document.querySelector('.hero-profile-wrapper')
    if (!profileWrapper || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    profileWrapper.style.transition = 'transform 0.18s cubic-bezier(0.25, 1, 0.5, 1)'
    profileWrapper.style.transformStyle = 'preserve-3d'

    let ticking = false
    window.addEventListener('mousemove', (e) => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2
        const ny = (e.clientY / window.innerHeight - 0.5) * 2
        profileWrapper.style.transform = `perspective(1000px) rotateX(${ny * -4}deg) rotateY(${nx * 4}deg)`
        ticking = false
      })
    }, { passive: true })

    document.querySelector('.hero')?.addEventListener('mouseleave', () => {
      profileWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
    }, { passive: true })
  }

  function runHeroAnimations() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set('.hero-title .char-wrap, #hero-desc, #hero-actions, .hero-profile-wrapper', { clearProps: 'all' })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
    tl.fromTo(
      '.hero-title .char-wrap',
      { y: '20%', opacity: 0, filter: 'blur(6px)', rotateX: -30, transformOrigin: 'top center' },
      { y: '0%', opacity: 1, filter: 'blur(0px)', rotateX: 0, duration: 0.8, stagger: 0.04, ease: 'power2.out' }
    )
      .fromTo('#hero-desc', { opacity: 0, y: 18, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 }, '-=0.6')
      .fromTo('#hero-actions', { opacity: 0, y: 12, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.5 }, '-=0.45')

    gsap.set('.hero-profile-wrapper', { opacity: 0, scale: 0.97 })
    gsap.to('.hero-profile-wrapper', {
      opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out', delay: 0.2,
      onComplete: () => gsap.set('.hero-profile-wrapper', { clearProps: 'opacity,scale' })
    })

    gsap.to('.hero-content', {
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.7 },
      y: -70,
      opacity: 0.7
    })
  }

  function initSectionReveals() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      gsap.set('section', { clearProps: 'opacity,transform' })
      return
    }

    document.querySelectorAll('section').forEach((section) => {
      if (section.classList.contains('hero')) return
      gsap.fromTo(
        section,
        { opacity: 0, y: 18 },
        {
          opacity: 1, y: 0, duration: 0.45, ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 94%', once: true }
        }
      )
    })

    document.querySelectorAll('.project-img-wrap img').forEach((img) => {
      gsap.to(img, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      })
    })

    document.querySelectorAll('.project-row').forEach((row) => {
      gsap.fromTo(
        row,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: row, start: 'top 86%' } }
      )
    })

    attachTilt('.project-body', 3, 0.3)
    attachTilt('.badge', 2, 0.15)

    document.querySelectorAll('.noyau-hud-card').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect()
        const cx = rect.width / 2, cy = rect.height / 2
        const tiltX = ((e.clientY - rect.top - cy) / cy) * -6
        const tiltY = ((e.clientX - rect.left - cx) / cx) * 6
        el.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.01,1.01,1.01)`
      })
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)'
      })
    })
  }

  function initCaseStudyModal() {
    window.openCaseStudy = (projectId) => {
      const modal = document.getElementById('case-study-modal')
      const projectEl = document.getElementById(projectId)
      if (!modal || !projectEl) return

      document.getElementById('cs-category').innerText = projectEl.querySelector('.project-category').innerText
      document.getElementById('cs-title').innerText = projectEl.querySelector('.project-title').innerText

      const tagsContainer = document.getElementById('cs-tags')
      tagsContainer.innerHTML = ''
      projectEl.querySelectorAll('.tag').forEach((tag) => {
        const newTag = document.createElement('span')
        newTag.className = 'tag'
        newTag.innerText = tag.innerText
        tagsContainer.appendChild(newTag)
      })

      const mediaContainer = document.getElementById('cs-media')
      const videoUrl = projectEl.getAttribute('data-video')
      const imageUrl = projectEl.getAttribute('data-image')
      if (videoUrl) {
        mediaContainer.innerHTML = `<iframe src="${videoUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
      } else if (imageUrl) {
        mediaContainer.innerHTML = `<img src="${imageUrl}" alt="Case Study Media">`
      } else {
        mediaContainer.innerHTML = ''
      }

      document.getElementById('cs-problem').innerText = projectEl.getAttribute('data-problem') || ''
      document.getElementById('cs-approach').innerText = projectEl.getAttribute('data-approach') || ''
      document.getElementById('cs-stack').innerText = projectEl.getAttribute('data-stack') || ''
      document.getElementById('cs-outcome').innerText = projectEl.getAttribute('data-outcome') || ''

      modal.classList.add('visible')
      gsap.fromTo('.case-study-content', { scale: 0.95, y: 40, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' })
    }

    window.closeCaseStudy = () => {
      const modal = document.getElementById('case-study-modal')
      if (!modal) return
      gsap.to('.case-study-content', { scale: 0.98, y: 30, opacity: 0, duration: 0.4, ease: 'power2.in' })
      setTimeout(() => {
        modal.classList.remove('visible')
        document.getElementById('cs-media').innerHTML = ''
      }, 400)
    }
  }

  function init() {
    initLenis()
    initCustomCursor()
    initMobileMenu()
    initMagneticButtons()
    initHeroTilt()
    initCaseStudyModal()
    runHeroAnimations()
    initSectionReveals()

    if (!resizeHandler) {
      resizeHandler = () => {
        ScrollTrigger.refresh()
        requestAnimationFrame(() => ScrollTrigger.refresh())
      }
    }

    window.addEventListener('resize', resizeHandler)
    window.addEventListener('load', () => requestAnimationFrame(() => ScrollTrigger.refresh()))
    ScrollTrigger.refresh()
  }

  function destroy() {
    if (resizeHandler) {
      window.removeEventListener('resize', resizeHandler)
      resizeHandler = null
    }

    lenis?.destroy()
    lenis = null
    ScrollTrigger.getAll().forEach((t) => t.kill())
  }

  return { init, destroy }
}
