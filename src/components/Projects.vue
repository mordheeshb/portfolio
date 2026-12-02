<template>
  <section class="section-projects" id="projects">
    <div class="container">
      <div class="section-header split-header">
        <div>
          <p class="section-eyebrow">Selected Work</p>
          <h2 class="section-title">
            <span>Product systems</span>
            <span class="highlight-text">built to ship.</span>
          </h2>
        </div>
        <p class="section-copy">
          A curated view of the first three projects in my portfolio, preserving each original detail and excluding the fourth project from the visible section.
        </p>
      </div>

      <div class="projects-list">
        <article v-for="(project, index) in visibleProjects" :key="project.id" :class="['project-row', { reverse: project.reverse }]">
          <div class="project-number">{{ project.number }}</div>

          <div class="project-body">
            <div class="project-meta">
              <span class="project-year">{{ project.year }}</span>
              <span class="project-category">{{ project.category }}</span>
            </div>

            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-desc">{{ project.desc }}</p>

            <div class="project-tags">
              <span v-for="tag in project.tags" :key="`${project.id}-${tag}`" class="tag">{{ tag }}</span>
            </div>

            <div class="project-links">
              <a v-if="project.video" :href="project.video" target="_blank" rel="noopener" class="project-link">Watch Demo</a>
            </div>
          </div>

          <div class="project-image">
            <div v-if="project.image" class="project-img-wrap">
              <img :src="project.image" :alt="project.title" />
            </div>
            <div v-else class="project-img-placeholder">✦</div>
            <div class="project-img-overlay"></div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <AiToolbox />
</template>

<script setup>
import { projects } from '../data/projects.js'
import AiToolbox from './AiToolbox.vue'

const visibleProjects = projects.slice(0, 3)
</script>
