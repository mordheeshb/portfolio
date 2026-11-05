<template>
  <div class="expertise-grid">
    <div v-for="(area, index) in expertiseAreas" :key="area.name" class="expertise-card">
      <div class="expertise-header">
        <span class="expertise-index">{{ String(index + 1).padStart(2, '0') }}</span>
        <h3>{{ area.name }}</h3>
      </div>
      <ul class="expertise-list">
        <li v-for="item in area.items" :key="item">{{ item }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { expertiseAreas } from '../data/skills.js'
</script>
