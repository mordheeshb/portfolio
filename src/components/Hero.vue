<template>
  <section class="hero" id="home">
    <span class="hero-bg-word">PORTFOLIO</span>
    <div class="hero-inner container">
      <div class="hero-content">
        <span class="hero-vertical-label">Software Engineer</span>

        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-num">+15</span>
            <span class="stat-label">Projects built</span>
          </div>
          <div class="stat-item">
            <span class="stat-num">+3</span>
            <span class="stat-label">Years learning</span>
          </div>
        </div>

        <h1 class="hero-title" id="hero-title">
          <span class="line"><span class="char-wrap">I BUILD</span></span>
          <span class="line"><span class="char-wrap">SCALABLE</span></span>
          <span class="line"><span class="char-wrap">SYSTEMS</span></span>
        </h1>

        <p class="hero-desc" id="hero-desc">
          — It's Mordheeshvara, an <strong>AI &amp; Full-Stack developer</strong> building scalable systems.
        </p>

        <div class="hero-actions" id="hero-actions">
          <a href="#projects" class="btn btn-primary" id="btn-view-work">
            <span class="btn-text">VIEW MY WORK</span>
            <span class="btn-icon"><i class="fa-solid fa-arrow-down"></i></span>
            <span class="btn-hover-bg"></span>
          </a>
          <a href="Mordheeshvara_Resume.pdf" target="_blank" class="btn btn-outline" id="btn-hire">
            <span class="btn-text">RESUME</span>
            <span class="btn-icon"><i class="fa-solid fa-file-pdf"></i></span>
            <span class="btn-hover-bg"></span>
          </a>
        </div>

        <span class="hero-scroll-bottom">Scroll down <i class="fa-solid fa-arrow-down"></i></span>
      </div>

      <div class="hero-profile-wrapper">
        <div class="profile-frame">
          <div class="profile-image-container">
            <img src="/img/hero-portrait.jpeg" alt="Mordheeshvara" class="profile-img" fetchpriority="high">
            <div class="profile-overlay"></div>
            <div class="profile-noise"></div>
          </div>
        </div>
      </div>
    </div>

    <span class="hero-scroll-right">Scroll down <i class="fa-solid fa-arrow-down"></i></span>
  </section>
</template>

<script setup>
</script>
