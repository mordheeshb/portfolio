<template>
  <Teleport to="body">
    <Transition name="aitb-modal">
      <div
        v-if="tool"
        class="aitb-modal-backdrop"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        :aria-labelledby="`aitb-modal-title-${tool.id}`"
        @click.self="$emit('close')"
      >
        <div ref="dialogRef" class="aitb-modal-card" tabindex="-1">
          <button
            type="button"
            class="aitb-modal-close"
            aria-label="Close technology details"
            @click="$emit('close')"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </button>

          <Transition name="aitb-swap" mode="out-in">
            <div :key="tool.id" class="aitb-modal-body">
              <header class="aitb-modal-header">
                <div class="aitb-modal-icon-shell">
                  <AiToolIcon :tool-id="tool.id" :size="48" />
                </div>

                <div class="aitb-modal-heading">
                  <h3 :id="`aitb-modal-title-${tool.id}`" class="aitb-modal-title">
                    {{ tool.name }}
                  </h3>
                  <div class="aitb-modal-badges">
                    <span class="aitb-category-pill">{{ tool.categoryLabel }}</span>
                    <span class="aitb-stage-pill">{{ tool.usageType }}</span>
                  </div>
                </div>
              </header>

              <div class="aitb-modal-divider" aria-hidden="true"></div>

              <div class="aitb-modal-sections">
                <section class="aitb-modal-block">
                  <h4 class="aitb-block-title">What it does</h4>
                  <p class="aitb-block-copy">{{ tool.whatItDoes }}</p>
                </section>

                <section class="aitb-modal-block">
                  <h4 class="aitb-block-title">How I use it</h4>
                  <p class="aitb-block-copy">{{ tool.howIUseIt }}</p>
                </section>

                <section class="aitb-modal-block">
                  <h4 class="aitb-block-title">
                    {{ tool.projects?.length ? 'Applied in my projects' : 'Exploration & learning' }}
                  </h4>

                  <ul v-if="tool.projects?.length" class="aitb-project-list">
                    <li
                      v-for="project in tool.projects"
                      :key="project.name"
                      class="aitb-project-item"
                    >
                      <div class="aitb-project-row">
                        <span class="aitb-project-name">{{ project.name }}</span>
                        <span class="aitb-project-status">{{ project.status }}</span>
                      </div>
                      <p class="aitb-project-desc">{{ project.description }}</p>
                    </li>
                  </ul>

                  <p v-else class="aitb-practice-note">
                    {{ tool.practiceNote }}
                  </p>
                </section>

                <section class="aitb-modal-block">
                  <h4 class="aitb-block-title">Key Capabilities</h4>
                  <div class="aitb-capabilities">
                    <span
                      v-for="capability in tool.capabilities"
                      :key="capability"
                      class="aitb-capability-tag"
                    >
                      {{ capability }}
                    </span>
                  </div>
                </section>
              </div>
            </div>
          </Transition>

          <footer v-if="totalCount > 1" class="aitb-modal-footer">
            <button
              type="button"
              class="aitb-nav-btn"
              aria-label="Previous technology"
              @click="$emit('prev')"
            >
              <span aria-hidden="true">←</span>
              <span>Prev</span>
            </button>

            <span class="aitb-nav-counter">
              {{ String(currentIndex + 1).padStart(2, '0') }} / {{ String(totalCount).padStart(2, '0') }}
            </span>

            <button
              type="button"
              class="aitb-nav-btn"
              aria-label="Next technology"
              @click="$emit('next')"
            >
              <span>Next</span>
              <span aria-hidden="true">→</span>
            </button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { nextTick, onUnmounted, ref, watch } from 'vue'
import AiToolIcon from './AiToolIcon.vue'

const props = defineProps({
  tool: {
    type: Object,
    default: null
  },
  currentIndex: {
    type: Number,
    default: 0
  },
  totalCount: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['close', 'prev', 'next'])

const dialogRef = ref(null)
let prevBodyOverflow = ''
let prevHtmlOverflow = ''
let isLocked = false

function lockScroll() {
  if (isLocked) return
  prevBodyOverflow = document.body.style.overflow
  prevHtmlOverflow = document.documentElement.style.overflow
  document.body.style.overflow = 'hidden'
  document.documentElement.style.overflow = 'hidden'
  isLocked = true
}

function unlockScroll() {
  if (!isLocked) return
  document.body.style.overflow = prevBodyOverflow
  document.documentElement.style.overflow = prevHtmlOverflow
  isLocked = false
}

function handleKeydown(event) {
  if (!props.tool) return
  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
  } else if (event.key === 'ArrowLeft' && props.totalCount > 1) {
    event.preventDefault()
    emit('prev')
  } else if (event.key === 'ArrowRight' && props.totalCount > 1) {
    event.preventDefault()
    emit('next')
  }
}

watch(
  () => props.tool,
  async (nextTool, prevTool) => {
    if (nextTool && !prevTool) {
      lockScroll()
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      dialogRef.value?.focus({ preventScroll: true })
    } else if (!nextTool && prevTool) {
      unlockScroll()
      window.removeEventListener('keydown', handleKeydown)
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  unlockScroll()
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.aitb-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 2200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background: rgba(24, 20, 16, 0.36);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
}

.aitb-modal-card {
  position: relative;
  width: 100%;
  max-width: 500px;
  max-height: min(88dvh, 760px);
  display: flex;
  flex-direction: column;
  background: #FAF7F2;
  color: #1E1B18;
  border: 1px solid #E2DAD0;
  border-radius: 20px;
  box-shadow:
    0 24px 64px rgba(28, 22, 16, 0.18),
    0 4px 16px rgba(28, 22, 16, 0.06);
  overflow: hidden;
  outline: none;
}

.aitb-modal-close {
  position: absolute;
  top: 1.15rem;
  right: 1.15rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: #6B6156;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.aitb-modal-close:hover,
.aitb-modal-close:focus-visible {
  background: #EFE9DF;
  border-color: #DFD6C9;
  color: #1E1B18;
  outline: none;
}

.aitb-modal-close svg {
  width: 1rem;
  height: 1rem;
}

.aitb-modal-body {
  padding: 1.65rem 1.75rem 1.4rem;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.aitb-modal-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-right: 2.25rem;
}

.aitb-modal-icon-shell {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 14px;
  background: #F4EFE6;
  border: 1px solid #E6DEC9;
  flex-shrink: 0;
}

.aitb-modal-heading {
  min-width: 0;
}

.aitb-modal-title {
  margin: 0 0 0.45rem;
  font-family: var(--font-display, 'Fraunces', serif);
  font-size: clamp(1.45rem, 2.5vw, 1.85rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.03em;
  color: #1D1A16;
}

.aitb-modal-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}

.aitb-category-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  background: #EFE7DA;
  color: #675B4D;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.62rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.aitb-stage-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  border: 1px solid #E3DAD0;
  color: #776B5D;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.68rem;
  font-weight: 500;
}

.aitb-modal-divider {
  height: 1px;
  margin: 1.25rem 0;
  background: #EAE2D6;
}

.aitb-modal-sections {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.aitb-modal-block {
  margin: 0;
}

.aitb-block-title {
  margin: 0 0 0.35rem;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.86rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #1D1A16;
}

.aitb-block-copy {
  margin: 0;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.88rem;
  line-height: 1.62;
  color: #4D463E;
}

.aitb-project-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.aitb-project-item {
  padding: 0.68rem 0.82rem;
  border-radius: 12px;
  background: #F4EFE6;
  border: 1px solid #E6DDD0;
}

.aitb-project-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.6rem;
  margin-bottom: 0.2rem;
}

.aitb-project-name {
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.84rem;
  font-weight: 600;
  color: #1E1B18;
}

.aitb-project-status {
  flex-shrink: 0;
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.6rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8C6843;
}

.aitb-project-desc {
  margin: 0;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.8rem;
  line-height: 1.5;
  color: #5C544B;
}

.aitb-practice-note {
  margin: 0;
  padding: 0.68rem 0.85rem;
  border-radius: 12px;
  background: #F4EFE6;
  border: 1px dashed #DDD2C3;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.82rem;
  line-height: 1.55;
  color: #5B5248;
}

.aitb-capabilities {
  display: flex;
  flex-wrap: wrap;
  gap: 0.42rem;
  margin-top: 0.4rem;
}

.aitb-capability-tag {
  display: inline-flex;
  align-items: center;
  padding: 0.34rem 0.72rem;
  border-radius: 999px;
  background: #EFE8DC;
  border: 1px solid #E3D9CA;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.74rem;
  font-weight: 500;
  color: #463F37;
}

.aitb-modal-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.9rem 1.75rem 1.15rem;
  border-top: 1px solid #EAE2D6;
  background: #F6F1E9;
}

.aitb-nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  border-radius: 999px;
  border: 1px solid #DDD3C5;
  background: #FAF7F2;
  color: #2A241E;
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.aitb-nav-btn:hover,
.aitb-nav-btn:focus-visible {
  background: #2A241E;
  border-color: #2A241E;
  color: #FAF7F2;
  outline: none;
}

.aitb-nav-counter {
  font-family: var(--font-mono, 'JetBrains Mono', monospace);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  color: #776B5D;
}

/* Modal entrance & exit transitions */
.aitb-modal-enter-active,
.aitb-modal-leave-active {
  transition: opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.aitb-modal-enter-active .aitb-modal-card,
.aitb-modal-leave-active .aitb-modal-card {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
}

.aitb-modal-enter-from,
.aitb-modal-leave-to {
  opacity: 0;
}

.aitb-modal-enter-from .aitb-modal-card,
.aitb-modal-leave-to .aitb-modal-card {
  opacity: 0;
  transform: translateY(10px) scale(0.97);
}

/* Tool switch transition */
.aitb-swap-enter-active,
.aitb-swap-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
}

.aitb-swap-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.aitb-swap-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 640px) {
  .aitb-modal-backdrop {
    align-items: flex-end;
    padding: 0;
  }

  .aitb-modal-card {
    max-width: 100%;
    max-height: 90dvh;
    border-radius: 22px 22px 0 0;
    border-bottom: none;
  }

  .aitb-modal-body {
    padding: 1.4rem 1.25rem 1.15rem;
  }

  .aitb-modal-icon-shell {
    width: 54px;
    height: 54px;
  }

  .aitb-modal-footer {
    padding: 0.85rem 1.25rem calc(1rem + env(safe-area-inset-bottom, 0px));
  }

  .aitb-modal-enter-from .aitb-modal-card,
  .aitb-modal-leave-to .aitb-modal-card {
    transform: translateY(28px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .aitb-modal-enter-active,
  .aitb-modal-leave-active,
  .aitb-modal-enter-active .aitb-modal-card,
  .aitb-modal-leave-active .aitb-modal-card,
  .aitb-swap-enter-active,
  .aitb-swap-leave-active,
  .aitb-modal-close,
  .aitb-nav-btn {
    transition: none !important;
  }
}
</style>
