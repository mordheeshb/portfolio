<template>
  <section class="section-about" id="about">
    <div class="container about-layout">
      <div class="about-copy">
        <p class="section-eyebrow">About</p>
        <h2 class="section-title">
          <span>Thoughtful engineering</span>
          <span class="highlight-text">for modern products.</span>
        </h2>

        <p class="about-desc">
          I’m <strong>Mordheeshvara</strong>, a software engineer with a strong focus on AI, product development, and full-stack systems. My work sits at the intersection of clean code, practical product thinking, and modern interfaces that people can actually use.
        </p>

        <p class="about-desc">
          I enjoy building tools that remove friction — whether that means designing elegant web experiences, integrating AI workflows, or creating backend systems that scale with confidence. My approach is simple: ship with clarity, design with intent, and keep solving for the real user.
        </p>

        <div class="about-meta">
          <div>
            <span class="meta-label">Focus</span>
            <strong>AI + product engineering</strong>
          </div>
          <div>
            <span class="meta-label">Approach</span>
            <strong>Simple, scalable, useful</strong>
          </div>
        </div>
      </div>

      <div class="about-side">
        <Skills />
      </div>
    </div>
  </section>
</template>

<script setup>
import Skills from './Skills.vue'
</script>
