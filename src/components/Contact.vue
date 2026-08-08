<template>
  <section class="section-contact" id="contact">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-left">
          <p class="section-eyebrow">GET IN TOUCH</p>
          <h2 class="section-title">
            <span>LET'S</span><br>
            <span class="highlight-text">Connect</span>
          </h2>
          <p class="contact-desc">
            Looking for a passionate Software Engineer? Let's talk about how I can add value to your engineering team.
          </p>

          <div class="contact-details">
            <a href="mailto:mordheeshb@gmail.com" class="contact-detail-item">
              <div class="contact-icon"><i class="fa-solid fa-envelope"></i></div>
              <div>
                <span class="detail-label">Email</span>
                <span class="detail-value">mordheeshb@gmail.com</span>
              </div>
            </a>
            <a href="https://github.com/mordheeshb" target="_blank" class="contact-detail-item">
              <div class="contact-icon"><i class="fa-brands fa-github"></i></div>
              <div>
                <span class="detail-label">GitHub</span>
                <span class="detail-value">github.com/mordheeshb</span>
              </div>
            </a>
            <a href="https://www.linkedin.com/in/mordheeshvara/" target="_blank" class="contact-detail-item">
              <div class="contact-icon"><i class="fa-brands fa-linkedin"></i></div>
              <div>
                <span class="detail-label">LinkedIn</span>
                <span class="detail-value">linkedin.com/in/mordheeshvara</span>
              </div>
            </a>
          </div>

          <div class="availability-badge">
            <span class="avail-dot"></span>
            <span>Open to Full-Time Roles</span>
          </div>
        </div>

        <div class="contact-right">
          <form class="contact-form" id="contact-form" action="mailto:mordheeshb@gmail.com" method="POST" enctype="text/plain">
            <div class="form-group">
              <input type="text" id="f-name" name="name" required autocomplete="off" placeholder=" ">
              <label for="f-name">Your Name</label>
              <span class="form-line"></span>
            </div>
            <div class="form-group">
              <input type="email" id="f-email" name="email" required autocomplete="off" placeholder=" ">
              <label for="f-email">Email Address</label>
              <span class="form-line"></span>
            </div>
            <div class="form-group">
              <textarea id="f-message" name="message" rows="4" required placeholder=" "></textarea>
              <label for="f-message">Message</label>
              <span class="form-line"></span>
            </div>
            <button type="submit" class="btn btn-submit" id="btn-submit">
              <span class="btn-text">SEND MESSAGE</span>
              <span class="btn-icon"><i class="fa-solid fa-paper-plane"></i></span>
              <span class="btn-hover-bg"></span>
            </button>
            <div class="form-success" id="form-success">
              <i class="fa-solid fa-circle-check"></i>
              Message sent! I'll get back to you within 24 hours.
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>
