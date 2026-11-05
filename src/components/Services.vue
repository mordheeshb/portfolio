<template>
  <section class="section-services" id="services">
    <div class="container">
      <div class="section-header split-header">
        <div>
          <p class="section-eyebrow">What I Build</p>
          <h2 class="section-title">
            <span>Capabilities shaped</span>
            <span class="highlight-text">for product teams.</span>
          </h2>
        </div>
        <p class="section-copy">
          I build digital products that are useful, intentional, and engineered to scale with business needs.
        </p>
      </div>

      <div class="services-grid">
        <article v-for="(service, index) in serviceList" :key="service.title" class="service-card">
          <span class="service-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <h3>{{ service.title }}</h3>
          <p>{{ service.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { serviceList } from '../data/skills.js'
</script>
