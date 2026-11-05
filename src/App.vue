<template>
  <div class="portfolio-root">
    <div class="page-glow" aria-hidden="true"></div>
    <div class="scroll-progress"><div class="scroll-progress-bar" id="scroll-progress-bar"></div></div>

    <Navbar />

    <main class="page-shell" id="smooth-wrapper">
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
import { onMounted, onUnmounted } from 'vue'
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Projects from './components/Projects.vue'
import Services from './components/Services.vue'
import Experience from './components/Experience.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import { useScrollAnimation } from './composables/useScrollAnimation.js'

const { init, destroy } = useScrollAnimation()

onMounted(() => {
  init()
})

onUnmounted(() => {
  destroy()
})
</script>
