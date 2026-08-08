<template>
  <section class="section-marquee" id="tech-stack">
    <p class="section-eyebrow center">TECHNOLOGIES I USE</p>
    <div class="marquee-wrapper">
      <div class="marquee-track">
        <div class="marquee-item" v-for="(tech, i) in [...techMarquee, ...techMarquee]" :key="tech + i">
          <span>{{ tech }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { techMarquee } from '../data/skills.js'
</script>
