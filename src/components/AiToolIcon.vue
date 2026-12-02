<template>
  <span class="aitb-icon-wrap" :style="{ width: `${size}px`, height: `${size}px` }" aria-hidden="true">
    <!-- Google Gemini -->
    <svg v-if="toolId === 'google-gemini'" viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="aitb-gemini-grad-1" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#EA4335" />
          <stop offset="32%" stop-color="#FBBC05" />
          <stop offset="68%" stop-color="#34A853" />
          <stop offset="100%" stop-color="#4285F4" />
        </linearGradient>
        <radialGradient id="aitb-gemini-grad-2" cx="25%" cy="25%" r="85%">
          <stop offset="0%" stop-color="#FF5E4D" stop-opacity="0.85" />
          <stop offset="45%" stop-color="#F9AB00" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#4285F4" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="aitb-gemini-grad-3" cx="80%" cy="25%" r="75%">
          <stop offset="0%" stop-color="#4285F4" stop-opacity="0.95" />
          <stop offset="100%" stop-color="#4285F4" stop-opacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M20 3C20.55 12.1 27.9 19.45 37 20C27.9 20.55 20.55 27.9 20 37C19.45 27.9 12.1 20.55 3 20C12.1 19.45 19.45 12.1 20 3Z"
        fill="url(#aitb-gemini-grad-1)"
      />
      <path
        d="M20 3C20.55 12.1 27.9 19.45 37 20C27.9 20.55 20.55 27.9 20 37C19.45 27.9 12.1 20.55 3 20C12.1 19.45 19.45 12.1 20 3Z"
        fill="url(#aitb-gemini-grad-2)"
      />
      <path
        d="M20 3C20.55 12.1 27.9 19.45 37 20C27.9 20.55 20.55 27.9 20 37C19.45 27.9 12.1 20.55 3 20C12.1 19.45 19.45 12.1 20 3Z"
        fill="url(#aitb-gemini-grad-3)"
      />
    </svg>

    <!-- Claude -->
    <svg v-else-if="toolId === 'claude'" viewBox="0 0 40 40" fill="none">
      <g stroke="#D97757" stroke-width="2.6" stroke-linecap="round">
        <line x1="20" y1="5.5" x2="20" y2="14.5" />
        <line x1="20" y1="25.5" x2="20" y2="34.5" />
        <line x1="5.5" y1="20" x2="14.5" y2="20" />
        <line x1="25.5" y1="20" x2="34.5" y2="20" />
        <line x1="9.7" y1="9.7" x2="16.1" y2="16.1" />
        <line x1="23.9" y1="23.9" x2="30.3" y2="30.3" />
        <line x1="30.3" y1="9.7" x2="23.9" y2="16.1" />
        <line x1="16.1" y1="23.9" x2="9.7" y2="30.3" />
        <line x1="14.2" y1="6.7" x2="17.8" y2="15" />
        <line x1="22.2" y1="25" x2="25.8" y2="33.3" />
        <line x1="33.3" y1="14.2" x2="25" y2="17.8" />
        <line x1="15" y1="22.2" x2="6.7" y2="25.8" />
      </g>
      <circle cx="20" cy="20" r="3.2" fill="#D97757" />
    </svg>

    <!-- Claude Code -->
    <svg v-else-if="toolId === 'claude-code'" viewBox="0 0 40 40" fill="none">
      <rect x="4" y="6" width="32" height="28" rx="6" fill="#231F1C" />
      <path d="M12.5 15.5L18.5 20L12.5 24.5" stroke="#FAF7F2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="20.5" y1="25.5" x2="28" y2="25.5" stroke="#FAF7F2" stroke-width="2.5" stroke-linecap="round" />
    </svg>

    <!-- ChatGPT (OpenAI Knot) -->
    <svg v-else-if="toolId === 'chatgpt'" viewBox="0 0 24 24" fill="none">
      <path
        d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
        fill="#1E1B18"
      />
    </svg>

    <!-- OpenAI Models -->
    <svg v-else-if="toolId === 'openai-models'" viewBox="0 0 24 24" fill="none">
      <path
        d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
        fill="#2E2A26"
      />
      <circle cx="12" cy="12" r="2.2" fill="#8C6B4B" />
    </svg>

    <!-- Google Antigravity -->
    <svg v-else-if="toolId === 'google-antigravity'" viewBox="0 0 40 40" fill="none">
      <path
        d="M20 5L34.5 32.5C35.1 33.6 34.1 34.8 32.9 34.4L25.6 31.8C24.7 31.5 23.9 30.8 23.5 29.9L20 22.3L16.5 29.9C16.1 30.8 15.3 31.5 14.4 31.8L7.1 34.4C5.9 34.8 4.9 33.6 5.5 32.5L20 5Z"
        fill="#231F1C"
      />
      <path d="M20 13.5L23.4 20.5H16.6L20 13.5Z" fill="#FAF7F2" />
    </svg>

    <!-- Cursor AI -->
    <svg v-else-if="toolId === 'cursor-ai'" viewBox="0 0 40 40" fill="none">
      <path d="M20 4L34 12V28L20 36L6 28V12L20 4Z" fill="#231F1C" />
      <path d="M20 4L34 12L20 20L6 12L20 4Z" fill="#47423C" />
      <path d="M20 20L34 12V28L20 36V20Z" fill="#181512" />
      <path d="M20 20L6 12V28L20 36V20Z" fill="#6E675F" />
      <path d="M20 9.5L29.5 15L20 20.5L20 9.5Z" fill="#FAF7F2" />
    </svg>

    <!-- GitHub Copilot -->
    <svg v-else-if="toolId === 'github-copilot'" viewBox="0 0 40 40" fill="none">
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M20 4C11.16 4 4 11.16 4 20C4 27.08 8.58 33.06 14.94 35.18C15.74 35.32 16.04 34.84 16.04 34.42C16.04 34.04 16.02 32.78 16.02 31.44C12 32.18 10.96 30.46 10.64 29.56C10.46 29.1 9.68 27.68 9 27.3C8.44 27 7.64 26.26 8.98 26.24C10.24 26.22 11.14 27.4 11.44 27.88C12.88 30.3 15.18 29.62 16.1 29.2C16.24 28.16 16.66 27.46 17.12 27.06C13.56 26.66 9.84 25.28 9.84 19.16C9.84 17.42 10.46 15.98 11.48 14.86C11.32 14.46 10.76 12.82 11.64 10.62C11.64 10.62 12.98 10.2 16.04 12.26C17.32 11.9 18.68 11.72 20.04 11.72C21.4 11.72 22.76 11.9 24.04 12.26C27.1 10.18 28.44 10.62 28.44 10.62C29.32 12.82 28.76 14.46 28.6 14.86C29.62 15.98 30.24 17.4 30.24 19.16C30.24 25.3 26.5 26.66 22.94 27.06C23.52 27.56 24.02 28.52 24.02 30.02C24.02 32.16 24 33.88 24 34.42C24 34.84 24.3 35.34 25.1 35.18C31.42 33.06 36 27.06 36 20C36 11.16 28.84 4 20 4Z"
        fill="#231F1C"
      />
    </svg>

    <!-- Groq -->
    <svg v-else-if="toolId === 'groq'" viewBox="0 0 40 40" fill="none">
      <circle cx="19" cy="17.5" r="7.5" stroke="#F55036" stroke-width="3.6" />
      <path d="M26.5 17.5V27C26.5 31.14 23.14 34.5 19 34.5C15.9 34.5 13.24 32.62 12.1 29.94" stroke="#F55036" stroke-width="3.6" stroke-linecap="round" />
    </svg>

    <!-- Ollama -->
    <svg v-else-if="toolId === 'ollama'" viewBox="0 0 40 40" fill="none">
      <path
        d="M14 14.5C12.5 10.5 12.8 6 14.8 5.2C16.6 4.5 17.8 8.5 18.2 11.8C19.4 11.5 20.6 11.5 21.8 11.8C22.2 8.5 23.4 4.5 25.2 5.2C27.2 6 27.5 10.5 26 14.5C28.5 16.5 29.8 19.8 29.5 23.8C29.2 28.8 25.2 33.5 20 33.5C14.8 33.5 10.8 28.8 10.5 23.8C10.2 19.8 11.5 16.5 14 14.5Z"
        stroke="#231F1C"
        stroke-width="2.1"
        stroke-linejoin="round"
        fill="#FAF7F2"
      />
      <circle cx="15.8" cy="20" r="1.4" fill="#231F1C" />
      <circle cx="24.2" cy="20" r="1.4" fill="#231F1C" />
      <ellipse cx="20" cy="25.2" rx="4.4" ry="3.2" stroke="#231F1C" stroke-width="1.8" />
      <path d="M18.6 24.4C19.4 25.3 20.6 25.3 21.4 24.4" stroke="#231F1C" stroke-width="1.6" stroke-linecap="round" />
    </svg>

    <!-- LangChain -->
    <svg v-else-if="toolId === 'langchain'" viewBox="0 0 40 40" fill="none">
      <!-- Bird head + chain loop -->
      <path
        d="M8.5 16.5C8.5 12.9 11.4 10 15 10C17.8 10 20.1 11.7 21 14.1L23.5 14.8L21.3 16.8C21.1 19.8 18.6 22.2 15.5 22.5L13 28.5H8.5L11.2 21.2C9.5 20.1 8.5 18.4 8.5 16.5Z"
        stroke="#231F1C"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <circle cx="15.2" cy="14.2" r="1.2" fill="#231F1C" />
      <rect x="21.5" y="19.5" width="9" height="5.5" rx="2.75" transform="rotate(-35 21.5 19.5)" stroke="#231F1C" stroke-width="2" />
      <rect x="25" y="24" width="9" height="5.5" rx="2.75" transform="rotate(-35 25 24)" stroke="#231F1C" stroke-width="2" />
    </svg>

    <!-- LangGraph -->
    <svg v-else-if="toolId === 'langgraph'" viewBox="0 0 40 40" fill="none">
      <path d="M10.5 13L19 20L29.5 13M19 20L12.5 28.5M19 20L27.5 28.5M29.5 13L31 23" stroke="#231F1C" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="9.5" cy="12" r="3" fill="#FAF7F2" stroke="#231F1C" stroke-width="2.1" />
      <circle cx="19" cy="20" r="3" fill="#231F1C" />
      <circle cx="29.5" cy="12" r="3" fill="#FAF7F2" stroke="#231F1C" stroke-width="2.1" />
      <circle cx="12" cy="29" r="3" fill="#FAF7F2" stroke="#231F1C" stroke-width="2.1" />
      <circle cx="28" cy="29" r="3" fill="#FAF7F2" stroke="#231F1C" stroke-width="2.1" />
    </svg>

    <!-- Model Context Protocol (MCP) -->
    <svg v-else-if="toolId === 'mcp'" viewBox="0 0 40 40" fill="none">
      <g stroke="#231F1C" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 24L21 12C23.2 9.8 26.8 9.8 29 12C31.2 14.2 31.2 17.8 29 20L17 32" />
        <path d="M13 28L25 16" />
        <path d="M11 20L19 28" />
        <circle cx="27" cy="14" r="1.4" fill="#231F1C" stroke="none" />
      </g>
    </svg>

    <!-- n8n AI Automation -->
    <svg v-else-if="toolId === 'n8n'" viewBox="0 0 40 40" fill="none">
      <path d="M10 20H18.5C21 20 22 13 25 13H29M18.5 20C21 20 22 27 25 27H29" stroke="#EA4B71" stroke-width="2.3" stroke-linecap="round" />
      <circle cx="8" cy="20" r="3" fill="#FAF7F2" stroke="#EA4B71" stroke-width="2.3" />
      <circle cx="16.5" cy="20" r="3" fill="#FAF7F2" stroke="#EA4B71" stroke-width="2.3" />
      <circle cx="31.5" cy="13" r="3" fill="#FAF7F2" stroke="#EA4B71" stroke-width="2.3" />
      <circle cx="31.5" cy="27" r="3" fill="#FAF7F2" stroke="#EA4B71" stroke-width="2.3" />
    </svg>

    <!-- ElevenLabs -->
    <svg v-else-if="toolId === 'elevenlabs'" viewBox="0 0 40 40" fill="none">
      <rect x="11" y="9" width="3.8" height="22" rx="1.2" fill="#231F1C" />
      <rect x="18.1" y="9" width="3.8" height="22" rx="1.2" fill="#231F1C" />
      <rect x="25.2" y="9" width="3.8" height="22" rx="1.2" fill="#231F1C" />
    </svg>

    <!-- Hugging Face -->
    <svg v-else-if="toolId === 'hugging-face'" viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="19" r="12.5" fill="#FFD21E" stroke="#E0A800" stroke-width="1" />
      <ellipse cx="14" cy="20" rx="2.3" ry="1.4" fill="#FF9D6E" opacity="0.65" />
      <ellipse cx="26" cy="20" rx="2.3" ry="1.4" fill="#FF9D6E" opacity="0.65" />
      <circle cx="15.5" cy="16.2" r="1.5" fill="#231F1C" />
      <circle cx="24.5" cy="16.2" r="1.5" fill="#231F1C" />
      <path d="M15 21.8C16.2 24.4 18 25.5 20 25.5C22 25.5 23.8 24.4 25 21.8" stroke="#231F1C" stroke-width="1.9" stroke-linecap="round" />
      <!-- Hugging hands -->
      <path d="M7.5 24.5C7 22.8 8.4 21.4 10 22.2L13.5 24.4C14.8 25.2 15.2 26.8 14.3 28.2C13.4 29.6 11.7 30 10.3 29L8.2 27.3C7.7 26.8 7.8 25.5 7.5 24.5Z" fill="#FFD21E" stroke="#231F1C" stroke-width="1.4" />
      <path d="M32.5 24.5C33 22.8 31.6 21.4 30 22.2L26.5 24.4C25.2 25.2 24.8 26.8 25.7 28.2C26.6 29.6 28.3 30 29.7 29L31.8 27.3C32.3 26.8 32.2 25.5 32.5 24.5Z" fill="#FFD21E" stroke="#231F1C" stroke-width="1.4" />
    </svg>

    <!-- Perplexity AI -->
    <svg v-else-if="toolId === 'perplexity-ai'" viewBox="0 0 40 40" fill="none">
      <g stroke="#20808D" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <line x1="20" y1="5" x2="20" y2="35" />
        <path d="M20 12.5L11 6.5V16.5L20 12.5Z" />
        <path d="M20 12.5L29 6.5V16.5L20 12.5Z" />
        <path d="M9 16.5H31V27.5H25V33L20 27.5L15 33V27.5H9V16.5Z" />
        <line x1="20" y1="16.5" x2="11" y2="25.5" />
        <line x1="20" y1="16.5" x2="29" y2="25.5" />
      </g>
    </svg>

    <!-- Windsurf -->
    <svg v-else-if="toolId === 'windsurf'" viewBox="0 0 40 40" fill="none">
      <path d="M8 10.5C15 10.5 22 13 31 19C23.5 18.5 17 17.5 11.5 14.5L8 10.5Z" fill="#1E293B" />
      <path d="M10.5 17.5C16.5 18 22 20 29 24.5C22.5 24.2 17 23.2 12.5 20.8L10.5 17.5Z" fill="#1E293B" />
      <path d="M14 24.2C18.5 24.8 22.5 26.2 26.5 29.5C21.8 29.2 18 28.4 15.2 26.6L14 24.2Z" fill="#1E293B" />
    </svg>
  </span>
</template>

<script setup>
defineProps({
  toolId: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    default: 38
  }
})
</script>

<style scoped>
.aitb-icon-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.aitb-icon-wrap svg {
  width: 100%;
  height: 100%;
  display: block;
}
</style>
