<template>
  <div
    class="project-row"
    :class="[project.variant, { reverse: project.reverse }]"
    :id="project.id"
    :data-video="project.video || null"
    :data-image="project.image || null"
    :data-problem="project.problem"
    :data-approach="project.approach"
    :data-stack="project.stack"
    :data-outcome="project.outcome"
  >
    <div class="project-number">{{ project.number }}</div>
    <div class="project-body">
      <div class="project-meta">
        <span class="project-year">{{ project.year }}</span>
        <span class="project-category">{{ project.category }}</span>
      </div>
      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-desc">{{ project.desc }}</p>
      <div class="project-tags">
        <span class="tag" v-for="tag in project.tags" :key="tag">{{ tag }}</span>
      </div>
      <a href="#contact" class="project-link" @click.prevent="$emit('open', project.id)">
        <span>VIEW CASE STUDY</span>
        <i class="fa-solid fa-arrow-right"></i>
      </a>
    </div>
    <div class="project-image">
      <div
        class="project-img-wrap"
        style="cursor: pointer; z-index: 20; position: relative;"
        data-cursor-text="VIEW"
        @click="$emit('open', project.id)"
      >
        <img v-if="project.image" :src="project.image" :alt="project.title" loading="lazy">
        <div v-else class="project-img-placeholder">
          <i class="fa-solid fa-chart-line"></i>
        </div>
        <div class="project-img-overlay" style="pointer-events: none;">
          <i class="fa-solid fa-expand play-icon-overlay"></i>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ project: { type: Object, required: true } })
defineEmits(['open'])
</script>

<style scoped>
.project-img-placeholder {
  width: 100%;
  height: 100%;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: linear-gradient(45deg, #0f0f0f, #1a1a1a);
}
.project-img-placeholder i {
  font-size: 4rem;
  color: rgba(255, 255, 255, 0.1);
}
</style>
