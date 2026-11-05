<template>
  <section class="section-experience" id="experience">
    <div class="container">
      <div class="section-header split-header">
        <div>
          <p class="section-eyebrow">Experience & Journey</p>
          <h2 class="section-title">
            <span>Built through</span>
            <span class="highlight-text">problem-solving.</span>
          </h2>
        </div>
        <p class="section-copy">
          My path has been shaped by product work, leadership, and a strong interest in how technology creates real everyday value.
        </p>
      </div>

      <div class="journey-layout">
        <div class="timeline-list">
          <article v-for="item in timeline" :key="item.title" class="timeline-item">
            <span class="timeline-year">{{ item.year }}</span>
            <div class="timeline-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.detail }}</p>
            </div>
          </article>
        </div>

        <aside class="certificates-card">
          <div class="cert-heading">Verified learning</div>
          <ul class="cert-list">
            <li v-for="cert in certifications" :key="cert.key">
              <span>{{ cert.key }}</span>
              <strong>{{ cert.value }}</strong>
            </li>
          </ul>
          <p class="quote">{{ tagline }}</p>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
import { timeline, certifications, tagline } from '../data/experience.js'
</script>
