<template>
  <div class="portfolio-root">
    <canvas id="three-canvas"></canvas>
    <div class="scroll-progress"><div class="scroll-progress-bar" id="scroll-progress-bar"></div></div>

    <div class="css-background"></div>
    <div class="noise-overlay"></div>

    <div class="custom-cursor" id="custom-cursor">
      <svg viewBox="0 0 40 40" width="32" height="32" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#00F0FF" stroke-width="1.5" fill="none">
          <circle cx="20" cy="20" r="8" opacity="0.5"/>
          <circle cx="20" cy="20" r="2" fill="#00F0FF"/>
          <path d="M 20 4 L 20 12 M 20 28 L 20 36 M 4 20 L 12 20 M 28 20 L 36 20"/>
        </g>
      </svg>
    </div>
    <div class="cursor-follower" id="cursor-follower"></div>

    <Navbar />

    <main id="smooth-wrapper">
      <div id="smooth-content">
        <Hero />
        <About />
        <Projects />
        <Services />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, nextTick } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Projects from './components/Projects.vue'
import Services from './components/Services.vue'
import Experience from './components/Experience.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import { useScrollAnimation } from './composables/useScrollAnimation.js'
import { initThreeBackground } from './three-bg.js'

const { init, destroy } = useScrollAnimation()

onMounted(() => {
  nextTick(() => {
    initThreeBackground()
    init()
  })
})

onUnmounted(() => {
  destroy()
})
</script>
