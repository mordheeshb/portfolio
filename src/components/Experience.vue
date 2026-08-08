<template>
  <section class="section-noyau" id="noyau">
    <div class="container">
      <p class="section-eyebrow">EXPERIENCE &amp; ACHIEVEMENTS</p>
      <h2 class="section-title">
        <span>LEADERSHIP</span><br>
        <span class="highlight-text">&amp; CERTIFICATIONS</span>
      </h2>

      <div class="noyau-grid">
        <div class="noyau-manifesto">
          <div class="manifesto-block" v-for="item in manifesto" :key="item.number">
            <span class="manifesto-number">{{ item.number }}</span>
            <h3 class="manifesto-heading">{{ item.heading }}</h3>
            <p class="manifesto-text">{{ item.text }}</p>
          </div>
        </div>

        <div class="noyau-visual">
          <div class="noyau-hud-card" data-cursor-text="CORE">
            <div class="hud-corner hud-tl"></div>
            <div class="hud-corner hud-tr"></div>
            <div class="hud-corner hud-bl"></div>
            <div class="hud-corner hud-br"></div>
            <div class="hud-content">
              <div class="hud-label">CERTIFICATIONS</div>
              <div class="hud-stat-row" v-for="cert in certifications" :key="cert.key">
                <span class="hud-key">{{ cert.key }}</span>
                <div class="hud-bar">
                  <div class="hud-fill" :style="{ width: cert.width }"></div>
                </div>
                <span class="hud-val">{{ cert.value }}</span>
              </div>
              <div class="hud-divider"></div>
              <div class="hud-tagline">{{ tagline }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { manifesto, certifications, tagline } from '../data/experience.js'
</script>
