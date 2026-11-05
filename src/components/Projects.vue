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

  <section class="section-projects ai-tools-section" id="ai-tools">
    <div class="container">
      <div class="section-header split-header">
        <div>
          <p class="section-eyebrow">AI Tooling</p>
          <h2 class="section-title">
            <span>AI tools</span>
            <span class="highlight-text">I understand and use.</span>
          </h2>
        </div>
        <p class="section-copy">
          A lightweight overview of the systems, workflows, and agentic tooling I evaluate and apply in modern product and engineering work.
        </p>
      </div>

      <div class="tools-grid">
        <button
          v-for="tool in aiTools"
          :key="tool.name"
          type="button"
          class="tool-card"
          :class="{ active: activeToolName === tool.name }"
          :aria-expanded="activeToolName === tool.name"
          @click="toggleTool(tool.name)"
        >
          <div class="tool-card-header">
            <span class="tool-badge" :style="{ background: tool.accent }">{{ tool.short }}</span>
            <span class="tool-toggle" aria-hidden="true">{{ activeToolName === tool.name ? '−' : '+' }}</span>
          </div>

          <div class="tool-category">{{ tool.category }}</div>
          <h3 class="tool-name">{{ tool.name }}</h3>

          <div class="tool-details" :class="{ open: activeToolName === tool.name }">
            <div class="tool-detail-inner">
              <div class="detail-group">
                <span class="detail-label">Overview</span>
                <p>{{ tool.overview }}</p>
              </div>

              <div class="detail-group">
                <span class="detail-label">Core Capabilities</span>
                <ul class="detail-list">
                  <li v-for="item in tool.coreCapabilities" :key="item">{{ item }}</li>
                </ul>
              </div>

              <div class="detail-group">
                <span class="detail-label">What I Understand</span>
                <p>{{ tool.whatIUnderstand }}</p>
              </div>

              <div class="detail-group">
                <span class="detail-label">Practical Applications</span>
                <ul class="detail-list">
                  <li v-for="item in tool.practicalApplications" :key="item">{{ item }}</li>
                </ul>
              </div>

              <div class="detail-group">
                <span class="detail-label">Development Workflow</span>
                <p>{{ tool.developmentWorkflow }}</p>
              </div>

              <div class="detail-group">
                <span class="detail-label">Technologies &amp; Integrations</span>
                <p>{{ tool.integrations }}</p>
              </div>

              <div v-if="tool.emergingConcepts?.length" class="detail-group">
                <span class="detail-label">Emerging AI Concepts</span>
                <ul class="detail-list">
                  <li v-for="item in tool.emergingConcepts" :key="item">{{ item }}</li>
                </ul>
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { projects } from '../data/projects.js'

const visibleProjects = projects.slice(0, 3)

const aiTools = [
  {
    name: 'Google Gemini',
    short: 'GM',
    category: 'Multimodal AI',
    accent: 'linear-gradient(135deg, rgba(124,154,255,0.2), rgba(93,117,220,0.44))',
    overview: 'Google Gemini is a multimodal AI model family designed for reasoning, context-heavy analysis, and cross-format workflows across text, images, code, and voice.',
    coreCapabilities: ['Multimodal understanding', 'Long-context processing', 'Gemini API integration', 'AI-assisted product workflows'],
    whatIUnderstand: 'I understand the model architecture and API patterns behind Gemini, particularly how long-context reasoning and multimodal inputs are used in product experiences and AI-assisted applications.',
    practicalApplications: ['AI copilots for research and summarisation', 'Document analysis for large content sets', 'Multimodal interfaces for UX and product prototyping'],
    developmentWorkflow: 'Gemini fits well when I need strong contextual reasoning, fast ideation, and product features that benefit from multimodal inputs rather than a purely text-only interaction.',
    integrations: 'Gemini API, Google AI ecosystem, prompt orchestration, structured output generation, real-time AI product experiences.',
    emergingConcepts: ['Agentic AI', 'Context engineering', 'Multimodal workflows'],
  },
  {
    name: 'Claude',
    short: 'CL',
    category: 'Reasoning AI',
    accent: 'linear-gradient(135deg, rgba(186,166,149,0.22), rgba(117,95,80,0.42))',
    overview: 'Claude is a reasoning-first AI model that excels at careful analysis, long-form synthesis, and high-quality collaboration on technical and product work.',
    coreCapabilities: ['Reasoning and analysis', 'Large context handling', 'Specification work', 'Coding assistance'],
    whatIUnderstand: 'I understand Claude as a strong tool for structured thought, design reasoning, and technical planning. It is especially useful for clarifying ambiguous requirements and exploring ideas deeply.',
    practicalApplications: ['Technical writing and architecture planning', 'Code review and debugging support', 'Product specification and requirement refinement'],
    developmentWorkflow: 'Claude fits into AI-assisted software engineering where reflection, nuance, and structured thinking matter as much as raw generation speed.',
    integrations: 'LLM API workflows, prompt engineering, analysis pipelines, structured planning assistants, code review collaboration.',
    emergingConcepts: ['Specification-driven development', 'Human-in-the-loop workflows', 'AI-assisted software engineering'],
  },
  {
    name: 'Claude Code',
    short: 'CC',
    category: 'Agentic Coding',
    accent: 'linear-gradient(135deg, rgba(188,148,99,0.2), rgba(103,79,61,0.42))',
    overview: 'Claude Code brings assistant-driven coding directly into terminal workflows, allowing AI to interpret repository context and help with implementation tasks.',
    coreCapabilities: ['Repository-aware coding', 'Debugging workflows', 'Refactoring support', 'Agentic code execution'],
    whatIUnderstand: 'I understand the value of coding agents for iterative implementation, fast task execution, and context-aware workflow acceleration in real engineering projects.',
    practicalApplications: ['Repository refactors', 'Issue triage and debugging', 'Feature scaffolding and implementation planning'],
    developmentWorkflow: 'It supports a more autonomous coding loop where the model understands the project, proposes changes, and helps me iterate faster without losing engineering judgment.',
    integrations: 'Terminal workflows, git-based code review, IDE collaboration, project-aware code generation.',
    emergingConcepts: ['Agentic AI', 'AI-assisted software engineering', 'Autonomous coding workflows'],
  },
  {
    name: 'ChatGPT',
    short: 'CG',
    category: 'General AI',
    accent: 'linear-gradient(135deg, rgba(102,213,175,0.2), rgba(26,123,94,0.42))',
    overview: 'ChatGPT is a versatile general-purpose LLM that supports reasoning, synthesis, conversation, coding help, and structured outputs across many workflows.',
    coreCapabilities: ['General reasoning', 'Code explanations', 'Tool calling', 'Structured output generation'],
    whatIUnderstand: 'I use ChatGPT as a rapid thinking partner for technical ideation, debugging strategy, and synthesis. It is valuable when paired with strong engineering judgment.',
    practicalApplications: ['Architecture ideation', 'Product brainstorming', 'Quick frontend and API exploration'],
    developmentWorkflow: 'It works best as a daily assistant for drafting, problem framing, rapid iteration, and technical communication across design and engineering.',
    integrations: 'API usage, prompt engineering, custom GPT workflows, product assistants, role-based agents.',
    emergingConcepts: ['Human-in-the-loop workflows', 'LLM UX', 'Structured AI interaction'],
  },
  {
    name: 'OpenAI Models',
    short: 'OA',
    category: 'Foundation Models',
    accent: 'linear-gradient(135deg, rgba(146,165,255,0.2), rgba(64,89,179,0.42))',
    overview: 'OpenAI models provide a broad ecosystem of foundation models used for chat, reasoning, tool calling, and incorporation into production-grade AI products.',
    coreCapabilities: ['Reasoning models', 'Function calling', 'Structured outputs', 'API-first integration'],
    whatIUnderstand: 'I understand how model selection, prompt design, tool integration, and safety patterns affect product quality and reliability in real-world AI systems.',
    practicalApplications: ['AI copilots for internal tools', 'Summarisation and data extraction', 'Intelligent automation in product workflows'],
    developmentWorkflow: 'They fit into the broader AI stack when I need dependable API infrastructure, model flexibility, and the ability to build human-facing AI features safely.',
    integrations: 'OpenAI API, function calling, embeddings, retrieval pipelines, moderation and guardrails.',
    emergingConcepts: ['Agentic AI', 'Context engineering', 'AI product patterns'],
  },
  {
    name: 'Google Antigravity',
    short: 'AG',
    category: 'AI Workflow',
    accent: 'linear-gradient(135deg, rgba(174,119,255,0.2), rgba(92,64,191,0.45))',
    overview: 'Google Antigravity reflects the growing direction of AI-assisted product and engineering workflows where experimentation, orchestration, and agentic execution are tightly connected.',
    coreCapabilities: ['Workflow experimentation', 'Rapid prototyping', 'AI-assisted orchestration', 'Product exploration'],
    whatIUnderstand: 'I understand Antigravity as part of a larger shift toward AI-native software workflows: faster iteration, lower friction, and more autonomous tooling around product development.',
    practicalApplications: ['AI-driven prototyping', 'Experimentation with product ideas', 'Cross-tool creative and technical workflows'],
    developmentWorkflow: 'It is especially relevant when I want to move quickly from concept to working prototype while keeping AI tools embedded in the development process.',
    integrations: 'AI workflow tooling, prompt-driven experiments, content generation loops, product prototyping tools.',
    emergingConcepts: ['Agentic AI', 'Autonomous AI agents', 'AI-native product loops'],
  },
  {
    name: 'Cursor AI',
    short: 'CU',
    category: 'AI Editor',
    accent: 'linear-gradient(135deg, rgba(120,133,255,0.2), rgba(56,77,163,0.42))',
    overview: 'Cursor AI is an AI-native editor that brings codebase context, agentic assistance, and code generation directly into the development environment.',
    coreCapabilities: ['Context-aware coding', 'Refactoring support', 'Codebase understanding', 'Agent mode assistance'],
    whatIUnderstand: 'I understand how AI-first editors change the programming loop by reducing context switching and accelerating implementation through repository-aware assistance.',
    practicalApplications: ['Rapid feature implementation', 'Code exploration and refactoring', 'Debugging with project context'],
    developmentWorkflow: 'Cursor is useful when I want AI to operate with the broader codebase context in mind, not just single-file suggestions.',
    integrations: 'Editor integrations, repo indexing, code generation, refactor loops, agentic development workflows.',
    emergingConcepts: ['AI-assisted software engineering', 'Agentic coding', 'Context engineering'],
  },
  {
    name: 'GitHub Copilot',
    short: 'GH',
    category: 'Developer Copilot',
    accent: 'linear-gradient(135deg, rgba(180,180,180,0.2), rgba(100,104,108,0.42))',
    overview: 'GitHub Copilot is a developer assistant for code completion, explanation, review support, and day-to-day implementation acceleration in mainstream engineering workflows.',
    coreCapabilities: ['Inline completion', 'Code suggestions', 'Code explanation', 'Review assistance'],
    whatIUnderstand: 'I understand its value in reducing repetitive work and speeding up boilerplate generation, while recognizing that architecture and correctness still depend on human judgment.',
    practicalApplications: ['Code generation and scaffolding', 'Refactor acceleration', 'Rapid onboarding assistance'],
    developmentWorkflow: 'It fits naturally into the standard engineering loop as a fast assistant for implementation and iteration, without replacing design and system awareness.',
    integrations: 'VS Code, GitHub, chat-based code assistance, pull request review workflows, editor tooling.',
    emergingConcepts: ['AI-assisted software engineering', 'Human-in-the-loop workflows'],
  },
  {
    name: 'Groq',
    short: 'GR',
    category: 'Inference',
    accent: 'linear-gradient(135deg, rgba(255,214,128,0.2), rgba(185,132,45,0.42))',
    overview: 'Groq focuses on high-speed inference infrastructure for LLMs, making low-latency AI experiences more practical at scale.',
    coreCapabilities: ['Low-latency inference', 'Fast responses', 'API-based LLM serving', 'High-throughput generation'],
    whatIUnderstand: 'I understand why latency matters so much in AI product experience. Groq is relevant when application responsiveness matters as much as model capability.',
    practicalApplications: ['Realtime AI assistants', 'Time-sensitive LLM apps', 'Fast interactive product experiences'],
    developmentWorkflow: 'It is used when the product needs near-real-time interaction and I want to reduce the delay between user input and model output.',
    integrations: 'LLM APIs, real-time AI apps, chat surfaces, high-speed inference pipelines.',
    emergingConcepts: ['Low-latency AI', 'Real-time agent systems'],
  },
  {
    name: 'Ollama',
    short: 'OL',
    category: 'Local AI',
    accent: 'linear-gradient(135deg, rgba(255,170,125,0.2), rgba(206,102,60,0.42))',
    overview: 'Ollama makes it easy to run open-source models locally, enabling privacy-focused experimentation and controlled AI execution environments.',
    coreCapabilities: ['Local model execution', 'Model management', 'Privacy-first workflows', 'Offline experimentation'],
    whatIUnderstand: 'I understand the value of local inference for testing, privacy-sensitive work, and evaluating open-source models without depending on a cloud service.',
    practicalApplications: ['Private AI prototyping', 'Local assistants', 'Model benchmarking and experimentation'],
    developmentWorkflow: 'It is especially useful when I need flexibility, data control, or a local sandbox for testing open-model pipelines.',
    integrations: 'Local model runtime, API wrappers, experimentation environments, private AI tooling.',
    emergingConcepts: ['Local-first AI', 'Privacy-preserving workflows'],
  },
  {
    name: 'LangChain',
    short: 'LC',
    category: 'AI Framework',
    accent: 'linear-gradient(135deg, rgba(130,178,255,0.2), rgba(52,119,190,0.42))',
    overview: 'LangChain is a framework for building LLM applications by chaining prompts, tools, retrieval logic, and external integrations into a coherent workflow.',
    coreCapabilities: ['Prompt chaining', 'Tool calling', 'Retrieval', 'Memory and orchestration'],
    whatIUnderstand: 'I understand LangChain as a practical framework for structuring AI applications that connect models to real data and tools in a maintainable way.',
    practicalApplications: ['RAG systems', 'AI assistant products', 'Multi-step reasoning workflows'],
    developmentWorkflow: 'It helps when I need to move from a single prompt to a system with retrieval, actions, context handling, and repeatable application logic.',
    integrations: 'Models, vector stores, tool APIs, retrieval pipelines, memory systems.',
    emergingConcepts: ['Context engineering', 'Retrieval-augmented generation', 'Agentic workflows'],
  },
  {
    name: 'LangGraph',
    short: 'LG',
    category: 'Agent Orchestration',
    accent: 'linear-gradient(135deg, rgba(130,244,205,0.18), rgba(43,170,135,0.42))',
    overview: 'LangGraph models agent workflows as directed graphs, allowing stateful execution paths, branching logic, and multi-step decision-making for AI systems.',
    coreCapabilities: ['Graph orchestration', 'Stateful workflows', 'Tool use chains', 'Multi-step agent logic'],
    whatIUnderstand: 'I understand the importance of graph-based orchestration for building robust AI agents with memory, branching workflows, and explicit control over execution states.',
    practicalApplications: ['Multi-agent research systems', 'Autonomous task workflows', 'Operational AI pipelines'],
    developmentWorkflow: 'It is valuable when the workflow must be controlled, observable, and reliable instead of a single flat prompt interaction.',
    integrations: 'Agent state management, tool execution graphs, decision nodes, AI operation loops.',
    emergingConcepts: ['Multi-Agent Systems', 'Stateful agents', 'Autonomous AI agents'],
  },
  {
    name: 'Model Context Protocol (MCP)',
    short: 'MCP',
    category: 'Protocol',
    accent: 'linear-gradient(135deg, rgba(255,206,130,0.2), rgba(178,116,43,0.42))',
    overview: 'MCP standardizes how AI systems connect with tools, resources, prompts, and external context to enable more interoperable and context-aware interactions.',
    coreCapabilities: ['Standardized tool access', 'Context integration', 'Resource exposure', 'AI-to-system connectivity'],
    whatIUnderstand: 'I understand MCP as a foundational layer for moving beyond brittle custom integrations and toward a cleaner, consistent way for AI systems to discover and use tools.',
    practicalApplications: ['AI tools connected to local systems', 'Developer intelligence surfaces', 'Context-aware knowledge assistants'],
    developmentWorkflow: 'It fits modern AI architecture when the goal is to connect models to real tools and data in a structured, reusable way.',
    integrations: 'APIs, file systems, developer tools, context providers, AI-native runtime systems.',
    emergingConcepts: ['Context engineering', 'AI tool interoperability', 'Tool calling'],
  },
  {
    name: 'n8n AI Automation',
    short: 'N8',
    category: 'Automation',
    accent: 'linear-gradient(135deg, rgba(109,152,255,0.2), rgba(61,90,183,0.42))',
    overview: 'n8n is a workflow automation platform for connecting services, APIs, and AI triggers in a low-code environment that can power operational automation.',
    coreCapabilities: ['Workflow automation', 'API orchestration', 'Event-driven logic', 'AI trigger integration'],
    whatIUnderstand: 'I understand how workflow automation complements AI: it connects AI outputs to real systems, business logic, and operational pipelines without custom glue code everywhere.',
    practicalApplications: ['Business process automation', 'AI-powered data pipelines', 'Service orchestration across tools'],
    developmentWorkflow: 'It is useful when multiple ecosystems need to work together and AI is only one part of a larger automation layer.',
    integrations: 'APIs, cron jobs, webhooks, databases, AI services, internal business systems.',
    emergingConcepts: ['Agentic AI', 'AI automation', 'Human-in-the-loop workflows'],
  },
  {
    name: 'ElevenLabs',
    short: 'EL',
    category: 'Voice AI',
    accent: 'linear-gradient(135deg, rgba(255,142,171,0.2), rgba(172,78,115,0.42))',
    overview: 'ElevenLabs focuses on realistic voice generation, speech synthesis, and audio experiences that make AI more natural in conversational products.',
    coreCapabilities: ['Text-to-speech', 'Voice cloning', 'Audio generation', 'Conversational sound design'],
    whatIUnderstand: 'I understand the importance of natural voice interfaces, accessibility, and product experience quality when AI communicates through sound rather than only text.',
    practicalApplications: ['Voice-based assistants', 'Narration and content production', 'Accessible product experiences'],
    developmentWorkflow: 'It fits product work where voice quality, personality, and clarity matter more than raw text-only flows.',
    integrations: 'Speech APIs, audio generation systems, voice interfaces, accessibility layers.',
    emergingConcepts: ['Human-in-the-loop workflows', 'Conversational AI'],
  },
  {
    name: 'Hugging Face',
    short: 'HF',
    category: 'Open Models',
    accent: 'linear-gradient(135deg, rgba(227,195,120,0.2), rgba(145,102,39,0.42))',
    overview: 'Hugging Face is the open-source AI ecosystem for models, datasets, Transformers, and experimentation across machine learning and LLM workflows.',
    coreCapabilities: ['Model discovery', 'Open-source models', 'Transformers', 'Inference tooling'],
    whatIUnderstand: 'I understand the ecosystem as a central place for open models, research experimentation, and practical evaluation of what is possible outside closed proprietary stacks.',
    practicalApplications: ['Model experimentation', 'Open-source AI prototyping', 'Research and benchmarking'],
    developmentWorkflow: 'It is useful when I want to evaluate models quickly, understand the broader modeling ecosystem, and prototype ideas without committing to one vendor-only approach.',
    integrations: 'Transformers, open-source models, inference APIs, dataset experimentation workflows.',
    emergingConcepts: ['Open models', 'Model evaluation', 'AI experimentation'],
  },
  {
    name: 'Perplexity AI',
    short: 'PX',
    category: 'Research AI',
    accent: 'linear-gradient(135deg, rgba(116,214,171,0.2), rgba(39,119,96,0.42))',
    overview: 'Perplexity AI is built around AI-powered research and answer synthesis, combining retrieval and summarisation to surface grounded responses from live information.',
    coreCapabilities: ['AI search', 'Source-grounded answers', 'Research synthesis', 'Web retrieval'],
    whatIUnderstand: 'I understand the value of AI research assistants for discovering material quickly, validating assumptions, and summarizing large amounts of public information into actionable insight.',
    practicalApplications: ['Product research', 'Competitive analysis', 'Rapid fact discovery and synthesis'],
    developmentWorkflow: 'It fits exploration-heavy workflows where gathering and understanding information quickly matters more than narrow algorithmic optimization.',
    integrations: 'Web search, retrieval flows, summarisation pipelines, research workflows.',
    emergingConcepts: ['AI-powered research', 'Grounded answers', 'Source discovery'],
  },
  {
    name: 'Windsurf',
    short: 'WS',
    category: 'AI IDE',
    accent: 'linear-gradient(135deg, rgba(130,110,255,0.2), rgba(84,61,185,0.42))',
    overview: 'Windsurf is an AI-native development environment designed to improve coding flow, reduce context switching, and support agentic development inside the editor.',
    coreCapabilities: ['AI-native coding environment', 'Context-aware editing', 'Workflow acceleration', 'Agentic task support'],
    whatIUnderstand: 'I understand Windsurf as part of the broader shift toward AI-first coding environments that combine editor intelligence, execution support, and project memory.',
    practicalApplications: ['Rapid coding iteration', 'Feature building and debugging', 'AI-assisted development with project context'],
    developmentWorkflow: 'It works especially well when I want an editor that understands my flow, assists with execution, and helps reduce the friction of implementing in complex systems.',
    integrations: 'AI-assisted IDE workflows, repo-aware tooling, agentic coding loops, dev environment acceleration.',
    emergingConcepts: ['Agentic AI', 'AI-native development environments', 'AI-assisted software engineering'],
  }
]

const activeToolName = ref('Google Gemini')

function toggleTool(name) {
  activeToolName.value = activeToolName.value === name ? null : name
}
</script>
