<template>
  <section class="aitb-section" id="ai-tools" aria-labelledby="aitb-heading">
    <div class="aitb-bg-arc" aria-hidden="true"></div>

    <div class="container aitb-container">
      <div class="aitb-eyebrow-row">
        <span class="aitb-eyebrow">AI TOOLBOX <span class="aitb-eyebrow-sep">/</span> 01</span>
        <span class="aitb-eyebrow-rule" aria-hidden="true"></span>
      </div>

      <div class="aitb-header">
        <h2 id="aitb-heading" class="aitb-title">
          <span class="aitb-title-main">AI tools</span>
          <span class="aitb-title-italic">I understand and use.</span>
        </h2>

        <p class="aitb-description">
          A collection of intelligent tools, models and engineering technologies I use to design, build and orchestrate modern AI applications.
        </p>
      </div>

      <div class="aitb-filters" role="tablist" aria-label="Filter AI tools by category">
        <button
          v-for="category in filters"
          :key="category"
          type="button"
          role="tab"
          class="aitb-filter-pill"
          :class="{ 'is-active': activeCategory === category }"
          :aria-selected="activeCategory === category"
          @click="selectCategory(category)"
        >
          {{ category }}
        </button>
      </div>

      <TransitionGroup name="aitb-grid" tag="div" class="aitb-grid" @before-leave="onBeforeLeave">
        <button
          v-for="tool in filteredTools"
          :key="tool.id"
          type="button"
          class="aitb-tile"
          :class="{ 'is-selected': selectedTool?.id === tool.id }"
          :aria-label="`Explore ${tool.name} (${tool.categoryLabel})`"
          @click="openTool(tool)"
        >
          <span class="aitb-tile-dot" aria-hidden="true"></span>
          <span class="aitb-tile-icon">
            <AiToolIcon :tool-id="tool.id" :size="38" />
          </span>
          <span class="aitb-tile-name">{{ tool.name }}</span>
        </button>
      </TransitionGroup>

      <div class="aitb-footer-hint">
        <span class="aitb-hint-text">Select a technology to explore</span>
        <span class="aitb-hint-line" aria-hidden="true"></span>
      </div>
    </div>

    <AiToolModal
      :tool="selectedTool"
      :current-index="selectedIndex"
      :total-count="filteredTools.length"
      @close="closeTool"
      @prev="stepTool(-1)"
      @next="stepTool(1)"
    />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { AI_TOOLBOX_FILTERS, AI_TOOLBOX_ITEMS } from '../data/aiToolbox.js'
import AiToolIcon from './AiToolIcon.vue'
import AiToolModal from './AiToolModal.vue'

const filters = AI_TOOLBOX_FILTERS
const activeCategory = ref('All')
const selectedToolId = ref(null)

const filteredTools = computed(() => {
  if (activeCategory.value === 'All') {
    return AI_TOOLBOX_ITEMS
  }
  return AI_TOOLBOX_ITEMS.filter((tool) => tool.categories.includes(activeCategory.value))
})

const selectedIndex = computed(() => {
  if (!selectedToolId.value) return -1
  return filteredTools.value.findIndex((tool) => tool.id === selectedToolId.value)
})

const selectedTool = computed(() => {
  if (selectedIndex.value < 0) return null
  return filteredTools.value[selectedIndex.value] || null
})

function selectCategory(category) {
  activeCategory.value = category
}

function openTool(tool) {
  selectedToolId.value = tool.id
}

function closeTool() {
  selectedToolId.value = null
}

function stepTool(delta) {
  const list = filteredTools.value
  if (!list.length || selectedIndex.value < 0) return
  const nextIndex = (selectedIndex.value + delta + list.length) % list.length
  selectedToolId.value = list[nextIndex].id
}

function onBeforeLeave(el) {
  if (!el.parentElement) return
  const { left, top, width, height } = el.getBoundingClientRect()
  const parentRect = el.parentElement.getBoundingClientRect()
  el.style.left = `${left - parentRect.left}px`
  el.style.top = `${top - parentRect.top}px`
  el.style.width = `${width}px`
  el.style.height = `${height}px`
}
</script>

<style scoped>
.aitb-section {
  position: relative;
  padding: 5.5rem 0 6.5rem;
  overflow: hidden;
}

.aitb-bg-arc {
  position: absolute;
  top: 1.5rem;
  right: max(-6rem, calc(50% - 760px));
  width: 240px;
  height: 240px;
  border-radius: 50%;
  border: 1px solid rgba(164, 144, 120, 0.25);
  pointer-events: none;
}

.aitb-container {
  position: relative;
  z-index: 1;
}

.aitb-eyebrow-row {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.25rem;
}

.aitb-eyebrow {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #7D7163;
}

.aitb-eyebrow-sep {
  margin: 0 0.25rem;
  color: #B2A594;
}

.aitb-eyebrow-rule {
  display: inline-block;
  width: 52px;
  height: 1px;
  background: #D6CCBE;
}

.aitb-header {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 2.5rem;
  margin-bottom: 2.35rem;
}

.aitb-title {
  margin: 0;
  font-family: var(--font-display, 'Fraunces', serif);
  font-size: clamp(2.55rem, 4.6vw, 4.3rem);
  line-height: 0.98;
  letter-spacing: -0.045em;
  color: #1D1A16;
}

.aitb-title-main {
  display: block;
  font-weight: 600;
}

.aitb-title-italic {
  display: block;
  font-style: italic;
  font-weight: 400;
  margin-top: 0.12em;
}

.aitb-description {
  margin: 0;
  padding-left: 1.75rem;
  border-left: 1px solid #DDD4C7;
  max-width: 31rem;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.97rem;
  line-height: 1.72;
  color: #544C43;
}

.aitb-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 2rem;
}

.aitb-filter-pill {
  padding: 0.52rem 1.08rem;
  border-radius: 999px;
  border: 1px solid #DDD3C5;
  background: rgba(252, 249, 244, 0.78);
  color: #4A4239;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.2s ease;
}

.aitb-filter-pill:hover,
.aitb-filter-pill:focus-visible {
  border-color: #B49A7D;
  color: #1D1A16;
  outline: none;
}

.aitb-filter-pill.is-active {
  background: #28221C;
  border-color: #28221C;
  color: #FAF7F2;
}

.aitb-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.95rem;
}

.aitb-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.72rem;
  min-height: 128px;
  padding: 1.15rem 0.75rem 1.05rem;
  border-radius: 14px;
  border: 1px solid #E3DCD0;
  background: #FBF9F5;
  box-shadow: 0 2px 8px rgba(34, 28, 22, 0.03);
  color: #1F1B17;
  text-align: center;
  cursor: pointer;
  transition:
    transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.24s ease,
    background-color 0.24s ease,
    box-shadow 0.24s ease;
}

.aitb-tile-dot {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #A57C52;
  opacity: 0;
  transform: scale(0.6);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.aitb-tile:hover,
.aitb-tile:focus-visible,
.aitb-tile.is-selected {
  transform: translateY(-2px) scale(1.015);
  border-color: #B18A62;
  background: #FDFBF7;
  box-shadow:
    0 12px 28px rgba(38, 30, 22, 0.08),
    0 2px 6px rgba(165, 124, 82, 0.08);
  outline: none;
}

.aitb-tile:hover .aitb-tile-dot,
.aitb-tile:focus-visible .aitb-tile-dot,
.aitb-tile.is-selected .aitb-tile-dot {
  opacity: 1;
  transform: scale(1);
}

.aitb-tile-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.aitb-tile:hover .aitb-tile-icon,
.aitb-tile.is-selected .aitb-tile-icon {
  transform: scale(1.05);
}

.aitb-tile-name {
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.81rem;
  font-weight: 500;
  line-height: 1.28;
  letter-spacing: -0.01em;
  color: #241F1A;
  max-width: 100%;
  word-break: break-word;
}

.aitb-footer-hint {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

.aitb-hint-text {
  flex-shrink: 0;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.64rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #84796B;
}

.aitb-hint-line {
  flex: 1;
  max-width: 180px;
  height: 1px;
  background: #DDD4C7;
}

/* Gentle grid filtering transitions */
.aitb-grid-move,
.aitb-grid-enter-active,
.aitb-grid-leave-active {
  transition:
    opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.aitb-grid-enter-from,
.aitb-grid-leave-to {
  opacity: 0;
  transform: scale(0.96);
}

.aitb-grid-leave-active {
  position: absolute;
  pointer-events: none;
}

@media (max-width: 1080px) {
  .aitb-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .aitb-header {
    grid-template-columns: 1fr;
    gap: 1.35rem;
  }

  .aitb-description {
    padding-left: 0;
    border-left: none;
    padding-top: 1rem;
    border-top: 1px solid #DDD4C7;
  }
}

@media (max-width: 720px) {
  .aitb-section {
    padding: 4rem 0 4.5rem;
  }

  .aitb-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .aitb-tile {
    min-height: 114px;
    padding: 0.95rem 0.55rem 0.9rem;
  }

  .aitb-tile-name {
    font-size: 0.76rem;
  }
}

@media (max-width: 440px) {
  .aitb-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .aitb-filter-pill {
    padding: 0.45rem 0.88rem;
    font-size: 0.76rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .aitb-tile,
  .aitb-tile-dot,
  .aitb-tile-icon,
  .aitb-filter-pill,
  .aitb-grid-move,
  .aitb-grid-enter-active,
  .aitb-grid-leave-active {
    transition: none !important;
  }

  .aitb-tile:hover,
  .aitb-tile:focus-visible,
  .aitb-tile.is-selected {
    transform: none;
  }
}
</style>
