<template>
  <section class="section-about" id="about">
    <div class="container">
      <div class="about-grid">
        <div class="about-left">
          <p class="section-eyebrow">WHO I AM</p>
          <h2 class="section-title">
            <span>THE STORY</span><br>
            <span class="highlight-text">Behind the Code</span>
          </h2>
          <p class="about-desc">
            I'm <strong>Mordheeshvara</strong> — a B.Tech student in Artificial Intelligence &amp; Data Science and a passionate Full Stack / AI Developer. I bring a strong academic and project foundation in machine learning, generative AI, cloud deployment, and full-stack web development.
          </p>
          <p class="about-desc">
            Beyond technical training, I am calm under pressure, dependable, and a fast learner. My experience leading projects during hackathons, including being an SIH National Finalist, has sharpened my ability to deliver under tight deadlines. I am committed to writing clean, reliable code and contributing meaningfully to product teams.
          </p>
          <a href="Mordheeshvara_Resume.pdf" target="_blank" class="btn btn-secondary" id="btn-resume">
            <span class="btn-text">DOWNLOAD DOSSIER</span>
            <span class="btn-icon"><i class="fa-solid fa-file-pdf"></i></span>
            <span class="btn-hover-bg"></span>
          </a>
        </div>

        <div class="about-right">
          <Skills />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import Skills from './Skills.vue'
</script>
