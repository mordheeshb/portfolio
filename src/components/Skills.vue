<template>
  <div class="skills-bento">
    <div
      v-for="(row, i) in skillRows"
      :key="i"
      class="skill-pill-row"
      :class="{ offset: row.offset }"
    >
      <span
        v-for="skill in row.items"
        :key="skill.name"
        class="skill-pill"
        :class="{ active: skill.active }"
      >{{ skill.name }}</span>
    </div>
  </div>

  <div class="about-badges">
    <div class="badge" v-for="badge in badges" :key="badge.label">
      <i :class="badge.icon"></i>
      <span>{{ badge.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { skillRows, badges } from '../data/skills.js'
</script>
