<template>
  <section class="section-projects" id="projects">
    <div class="container">
      <p class="section-eyebrow">PORTFOLIO</p>
      <h2 class="section-title"><span>SELECTED</span> <span class="highlight-text">WORKS</span></h2>

      <ProjectCard
        v-for="project in projects.slice(0, 3)"
        :key="project.id"
        :project="project"
        @open="openCaseStudy"
      />
    </div>

    <div class="container" style="margin-top: 60px;">
      <ProjectCard :project="projects[3]" @open="openCaseStudy" />
    </div>
  </section>

  <!-- Cinematic case study modal -->
  <div class="case-study-overlay" id="case-study-modal" @click="closeCaseStudy">
    <div class="case-study-close" id="case-study-close" @click="closeCaseStudy">
      <i class="fa-solid fa-xmark"></i>
    </div>
    <div class="case-study-content" @click.stop>
      <div class="case-study-header">
        <span class="cs-category" id="cs-category">Category</span>
        <h2 class="cs-title" id="cs-title">Project Title</h2>
        <div class="cs-tags" id="cs-tags"></div>
      </div>

      <div class="case-study-body">
        <div class="cs-media" id="cs-media"></div>

        <div class="cs-grid">
          <div class="cs-block">
            <div class="cs-block-title">01 // The Problem</div>
            <p id="cs-problem"></p>
          </div>
          <div class="cs-block">
            <div class="cs-block-title">02 // The Approach</div>
            <p id="cs-approach"></p>
          </div>
          <div class="cs-block">
            <div class="cs-block-title">03 // The Stack</div>
            <p id="cs-stack"></p>
          </div>
          <div class="cs-block">
            <div class="cs-block-title">04 // The Outcome</div>
            <p id="cs-outcome"></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ProjectCard from './ProjectCard.vue'
import { projects } from '../data/projects.js'

function openCaseStudy(id) {
  window.openCaseStudy?.(id)
}
function closeCaseStudy() {
  window.closeCaseStudy?.()
}
</script>
