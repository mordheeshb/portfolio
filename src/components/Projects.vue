<template>
  <section class="section-projects ai-tools-section" id="projects">
    <div class="container ai-tools-shell">
      <div class="ai-showcase-preview" aria-label="AI tool preview panel">
        <div class="preview-surface">
          <div class="preview-grid">
            <div
              v-for="(tool, index) in aiTools.slice(0, 6)"
              :key="tool.name"
              class="preview-chip"
              :class="{ active: activeTool?.name === tool.name }"
              :style="{ '--delay': `${index * 80}ms` }"
            >
              <span>{{ tool.short }}</span>
            </div>
          </div>
          <div class="preview-badge">{{ activeTool ? activeTool.short : 'AI' }}</div>
        </div>
      </div>

      <div class="ai-tools-panel">
        <div class="ai-tools-header">
          <span class="meta-kicker">MAY 2026</span>
          <span class="meta-divider">•</span>
          <span class="meta-kicker">AI TOOLKIT</span>
        </div>

        <h2 class="ai-tools-title">AI Tools &amp; Technologies</h2>

        <p class="ai-tools-summary">
          I explore modern AI workflows across model APIs, agent tooling, orchestration,
          and developer experience. This stack reflects how I think about building with AI responsibly,
          efficiently, and with practical product impact.
        </p>

        <div class="tool-grid">
          <button
            v-for="tool in aiTools"
            :key="tool.name"
            class="tool-card"
            :class="{ active: activeTool?.name === tool.name }"
            type="button"
            @click="toggleTool(tool.name)"
          >
            <div class="tool-card-top">
              <span class="tool-mark" :style="{ background: tool.accent }">{{ tool.short }}</span>
              <span class="expand-indicator">{{ activeTool?.name === tool.name ? '−' : '+' }}</span>
            </div>
            <span class="tool-category">{{ tool.category }}</span>
            <h3>{{ tool.name }}</h3>
          </button>
        </div>

        <div v-if="activeTool" class="tool-detail open">
          <div class="tool-detail-inner">
            <div class="detail-header">
              <span class="detail-mark" :style="{ background: activeTool.accent }">{{ activeTool.short }}</span>
              <div>
                <span class="detail-kicker">Selected Tool</span>
                <h3>{{ activeTool.name }}</h3>
              </div>
            </div>

            <div class="detail-block">
              <span class="detail-label">What it is:</span>
              <p>{{ activeTool.whatItIs }}</p>
            </div>

            <div class="detail-block">
              <span class="detail-label">What I know:</span>
              <p>{{ activeTool.whatIKnow }}</p>
            </div>

            <div class="detail-block">
              <span class="detail-label">How it is used:</span>
              <p>{{ activeTool.howUsed }}</p>
            </div>

            <div class="detail-block">
              <span class="detail-label">My Experience:</span>
              <p>{{ activeTool.experience }}</p>
            </div>

            <div class="detail-block">
              <span class="detail-label">Example Applications:</span>
              <ul class="example-list">
                <li v-for="example in activeTool.examples" :key="example">{{ example }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const aiTools = [
  {
    name: 'Google Gemini',
    short: 'GM',
    category: 'Multimodal AI',
    accent: 'linear-gradient(135deg, rgba(109,168,255,0.2), rgba(57,91,255,0.38))',
    whatItIs: 'Google Gemini is a multimodal foundation model family built for reasoning, long-context understanding, and cross-format AI interactions across text, images, code, and audio.',
    whatIKnow: 'I understand the core model capabilities, API patterns, prompt design, and how Gemini fits into AI-assisted product workflows. I follow the ecosystem closely and can reason about model trade-offs and usage patterns.',
    howUsed: 'Gemini is used for rapid prototyping, multimodal interfaces, research synthesis, and AI-assisted application building where long-context reasoning is valuable.',
    experience: 'Conceptual understanding plus practical experimentation with model APIs and prompt patterns. I am continuing to deepen production-oriented experience in this area.',
    examples: [
      'Multimodal AI capabilities across text, image, and audio workflows.',
      'Long-context processing for summarisation, retrieval, and document analysis.',
      'Gemini API integration for AI-assisted product experiences.'
    ]
  },
  {
    name: 'Claude',
    short: 'CL',
    category: 'Reasoning AI',
    accent: 'linear-gradient(135deg, rgba(153,117,77,0.22), rgba(102,80,58,0.42))',
    whatItIs: 'Claude is a conversational AI model focused on thoughtful reasoning, document analysis, and high-quality software collaboration for coding and knowledge work.',
    whatIKnow: 'I value Claude for long-form reasoning, structured planning, writing, and specification work. I understand the patterns behind using it effectively for code review, design thinking, and architecture discussions.',
    howUsed: 'It is used for planning, feature breakdowns, technical documentation, debugging strategy, and supporting thoughtful AI-assisted development workflows.',
    experience: 'I have practical experience using Claude as a thinking partner for analysis and product work, with a strong understanding of the workflow value it brings to software teams.',
    examples: [
      'AI-assisted software development and code review.',
      'Specification and planning workflows for product and engineering teams.',
      'Large-context analysis for technical documents and implementation notes.'
    ]
  },
  {
    name: 'Claude Code',
    short: 'CC',
    category: 'Agentic Coding',
    accent: 'linear-gradient(135deg, rgba(189,138,92,0.18), rgba(92,73,52,0.46))',
    whatItIs: 'Claude Code is an AI-native coding workflow that brings model-driven reasoning directly into the terminal and repository context for coding tasks.',
    whatIKnow: 'I understand the value of agentic development, repository-aware coding, iterative refinement, and prompt-driven engineering loops. I see it as a powerful bridge between LLM reasoning and real code execution.',
    howUsed: 'It is used to generate, refactor, debug, and reason through code while retaining context from the project structure and task goals.',
    experience: 'Hands-on experimentation with agentic coding patterns and workflow design; I understand the advantages and limitations of using AI for repository-scale development.',
    examples: [
      'Refactoring existing codebases with guided AI collaboration.',
      'Runtime debugging via targeted repository context and code reasoning.',
      'Rapid feature scaffolding and implementation planning in complex projects.'
    ]
  },
  {
    name: 'ChatGPT',
    short: 'CG',
    category: 'General AI',
    accent: 'linear-gradient(135deg, rgba(92,214,169,0.18), rgba(21,115,84,0.42))',
    whatItIs: 'ChatGPT is a general-purpose conversational AI system used for reasoning, synthesis, coding help, technical exploration, and human-like dialogue.',
    whatIKnow: 'I understand how to use it for ideation, technical explanation, debugging, abstraction, and workflow acceleration without replacing disciplined engineering judgment.',
    howUsed: 'It supports brainstorming, API exploration, frontend iteration, architectural thinking, and quick-turn code or concept validation.',
    experience: 'I use ChatGPT as a practical assistant in product and technical problem solving, especially for ideation, iteration, and quick technical clarification.',
    examples: [
      'Fast technical concept exploration and architecture ideation.',
      'Debugging ideas and code review conversations.',
      'Prompt-driven UI and product iteration for frontend work.'
    ]
  },
  {
    name: 'OpenAI',
    short: 'OA',
    category: 'Model Platform',
    accent: 'linear-gradient(135deg, rgba(144,164,255,0.20), rgba(68,93,218,0.40))',
    whatItIs: 'OpenAI is the ecosystem of large language models and APIs that powers many modern AI experiences, from chat to tool calling to structured reasoning workflows.',
    whatIKnow: 'I understand the model ecosystem, API composition patterns, safety and reliability considerations, and how to reason about model quality versus task fit.',
    howUsed: 'It is used for AI product features, developer tooling, summarisation, classification, and agentic interaction design in modern applications.',
    experience: 'Conceptual and practical understanding of the platform’s model families and integration patterns, with emphasis on thoughtful system design.',
    examples: [
      'Embedding AI into developer tools and product workflows.',
      'API-driven chat and reasoning experiences with structured outputs.',
      'Building AI-powered features with guardrails and evaluation in mind.'
    ]
  },
  {
    name: 'Google Antigravity',
    short: 'AG',
    category: 'AI Workflow',
    accent: 'linear-gradient(135deg, rgba(168,99,255,0.18), rgba(92,64,190,0.42))',
    whatItIs: 'Google Antigravity represents the direction of AI-assisted creative and technical workflow experimentation, bridging prototyping, reasoning, and product tooling.',
    whatIKnow: 'I follow the emerging AI workflow patterns that emphasize experimentation, rapid prototyping, and model integration across multiple interfaces and tools.',
    howUsed: 'It is relevant for creative AI workflows, rapid ideation, and product exploration where speed and experimentation matter more than rigid process.',
    experience: 'I understand the concept and its relevance in modern AI experimentation, but I would treat it as part of the broader ecosystem rather than a single isolated toolchain.',
    examples: [
      'AI-assisted prototype exploration and user experience ideation.',
      'Rapid concept generation around AI-native product patterns.',
      'Experimentation in cross-tool AI workflow design.'
    ]
  },
  {
    name: 'Cursor AI',
    short: 'CU',
    category: 'AI Editor',
    accent: 'linear-gradient(135deg, rgba(110,130,255,0.18), rgba(53,78,150,0.40))',
    whatItIs: 'Cursor AI is an AI-first code editor that brings context-aware code generation, editing, and project understanding into the development workflow.',
    whatIKnow: 'I understand the appeal of editor-integrated AI for code iteration, debugging shortcuts, and reducing friction during implementation. I value the way it changes the development loop.',
    howUsed: 'It is used for code generation, refactoring, repository-aware assistance, and accelerating iteration in both greenfield and existing codebases.',
    experience: 'Hands-on familiarity with AI-assisted editing workflows and the practical benefits they bring to speed, clarity, and code exploration.',
    examples: [
      'Context-aware code generation inside the editor.',
      'Rapid code refactors and debugging assistance.',
      'Repository exploration with AI-backed implementation support.'
    ]
  },
  {
    name: 'GitHub Copilot',
    short: 'GH',
    category: 'Developer Copilot',
    accent: 'linear-gradient(135deg, rgba(172,172,172,0.18), rgba(78,82,88,0.42))',
    whatItIs: 'GitHub Copilot is an AI coding assistant embedded in developer workflows to help with code completion, explanation, and task acceleration.',
    whatIKnow: 'I understand how Copilot fits into everyday engineering work, especially for boilerplate, API matching, refactoring support, and quick implementation suggestions.',
    howUsed: 'It is used to improve velocity in day-to-day development while still requiring human judgment for correctness, architecture, and edge cases.',
    experience: 'Practical experience with AI-assisted coding workflows and an understanding of where they help most in a modern dev environment.',
    examples: [
      'Code completion and boilerplate generation.',
      'Refactor assistance and implementation speedups.',
      'Code explanation and architecture-oriented support during delivery.'
    ]
  },
  {
    name: 'Groq',
    short: 'GR',
    category: 'Inference',
    accent: 'linear-gradient(135deg, rgba(255,210,120,0.18), rgba(180,120,35,0.42))',
    whatItIs: 'Groq provides high-speed inference infrastructure optimized for low-latency language model execution and real-time AI application experiences.',
    whatIKnow: 'I know the importance of inference speed, throughput, and latency in production AI workloads. I understand why low-latency models matter for interactive tools and APIs.',
    howUsed: 'It is relevant for applications requiring fast response times, AI-powered assistants, and real-time or near-real-time inference at scale.',
    experience: 'Conceptual understanding of inference architecture and practical awareness of how latency and hardware choice affect AI experience quality.',
    examples: [
      'Low-latency chat experiences for AI products.',
      'Realtime AI-powered interactive tools and assistants.',
      'Fast prototyping for time-sensitive AI workflows.'
    ]
  },
  {
    name: 'Ollama',
    short: 'OL',
    category: 'Local AI',
    accent: 'linear-gradient(135deg, rgba(255,139,109,0.18), rgba(204,90,58,0.42))',
    whatItIs: 'Ollama makes it easy to run open-source local models on a machine for privacy-minded AI experimentation and private workflows.',
    whatIKnow: 'I understand the value of local inference for experimentation, offline work, privacy-aware tooling, and evaluating open models without depending on cloud APIs.',
    howUsed: 'It is used for local test environments, model benchmarking, private prototypes, and AI workflows that need control over data and inference cost.',
    experience: 'Practical experimentation with running local models and understanding the trade-offs between local inference and hosted model services.',
    examples: [
      'Running open-source models locally for prototyping.',
      'Private AI tooling without external API dependencies.',
      'Model evaluation and experimentation in a controlled environment.'
    ]
  },
  {
    name: 'LangChain',
    short: 'LC',
    category: 'AI Framework',
    accent: 'linear-gradient(135deg, rgba(122,181,255,0.18), rgba(43,117,177,0.42))',
    whatItIs: 'LangChain is a framework for building LLM-powered applications, chaining model calls, tools, memory, and retrieval into structured application flows.',
    whatIKnow: 'I understand the abstractions around chains, prompts, memory, tools, and retrieval. I know how it helps structure AI app logic and reduce ad hoc orchestration.',
    howUsed: 'It is used to build assistants, RAG systems, and agentic tools that connect language models to data sources, external tools, and workflows.',
    experience: 'Strong conceptual knowledge of the framework and practical workflow understanding for composing AI feature logic into maintainable systems.',
    examples: [
      'RAG systems for grounded knowledge retrieval.',
      'Tool-using AI assistants and agent workflows.',
      'Structured orchestration across prompts, retrieval, and tools.'
    ]
  },
  {
    name: 'LangGraph',
    short: 'LG',
    category: 'Agent Orchestration',
    accent: 'linear-gradient(135deg, rgba(126,243,205,0.16), rgba(42,179,140,0.42))',
    whatItIs: 'LangGraph is a graph-based orchestration framework for building stateful, multi-step AI agents and workflows with clear control flow.',
    whatIKnow: 'I understand the concept of graph-based agent orchestration, state transition management, branching reasoning paths, and how to model reliable AI workflows.',
    howUsed: 'It is used for agentic systems that require memory, decisions, tool calls, and structured workflow execution across multiple steps.',
    experience: 'Conceptual understanding of workflow orchestration patterns and how they relate to robust AI applications and agent systems.',
    examples: [
      'Stateful multi-step AI agents with branching logic.',
      'Tool use orchestration and turn-based reasoning systems.',
      'Complex AI workflows with checkpoints and decision nodes.'
    ]
  },
  {
    name: 'Model Context Protocol (MCP)',
    short: 'MCP',
    category: 'Protocol',
    accent: 'linear-gradient(135deg, rgba(255,196,138,0.18), rgba(176,118,46,0.42))',
    whatItIs: 'Model Context Protocol (MCP) is an open standard for connecting AI models to tools, resources, and external context in a structured, interoperable way.',
    whatIKnow: 'I understand the architecture behind contextual tool exposure, resource integration, and the idea of letting models operate over real tools without brittle custom glue.',
    howUsed: 'It is used to connect LLM agents to filesystems, APIs, documentation, and operational tools while standardising the context model.',
    experience: 'Conceptual and implementation-level understanding of how MCP fits into modern AI tooling ecosystems, especially for context-aware systems.',
    examples: [
      'Connecting AI models to external tools and resources.',
      'Tool calling and resource integration for context-aware assistants.',
      'Standardising AI-to-system communication in developer tools.'
    ]
  },
  {
    name: 'n8n',
    short: 'N8',
    category: 'Automation',
    accent: 'linear-gradient(135deg, rgba(98,160,255,0.18), rgba(58,87,163,0.42))',
    whatItIs: 'n8n is a workflow automation tool for connecting services, APIs, and event-driven processes in a low-code yet extensible way.',
    whatIKnow: 'I understand the value of workflow automation for operational efficiency, AI integrations, and connecting fragmented tools into coherent internal systems.',
    howUsed: 'It is used to automate AI triggers, data pipelines, notifications, and service orchestration around modern product and internal workflows.',
    experience: 'Practical awareness of automation-first thinking and how it complements AI-native development in real business environments.',
    examples: [
      'Connecting AI tools to forms, databases, and notifications.',
      'Workflow automation for internal operations and content pipelines.',
      'Event-driven orchestration across business systems.'
    ]
  },
  {
    name: 'ElevenLabs',
    short: 'EL',
    category: 'Voice AI',
    accent: 'linear-gradient(135deg, rgba(255,133,166,0.18), rgba(165,65,112,0.42))',
    whatItIs: 'ElevenLabs is a voice AI platform specialising in realistic text-to-speech, voice cloning, and expressive audio generation for product experiences.',
    whatIKnow: 'I understand the role of voice AI in product design, accessibility, and immersive user experiences, plus the technical trade-offs around realism and control.',
    howUsed: 'It is used for voice interfaces, narration, content production, and conversational experiences where sound quality and naturalism matter.',
    experience: 'Conceptual understanding of voice AI and its product impact, especially in storytelling, assistance, and human-centred interfaces.',
    examples: [
      'Narration and voiceovers for product experiences.',
      'Voice-enabled interfaces and AI assistants.',
      'Audio generation for content and accessibility use cases.'
    ]
  },
  {
    name: 'Hugging Face',
    short: 'HF',
    category: 'Open Models',
    accent: 'linear-gradient(135deg, rgba(229,183,103,0.18), rgba(145,102,40,0.42))',
    whatItIs: 'Hugging Face is the ecosystem for open-source models, transformers, datasets, and model experimentation across machine learning workflows.',
    whatIKnow: 'I understand the importance of open model access, ecosystem tooling, and experimentation in modern AI. It is an essential reference point for model evaluation and learning.',
    howUsed: 'It supports experimentation with open-source models, model adapters, and the broader ML ecosystem for research prototyping and applied AI work.',
    experience: 'Strong conceptual understanding and practical familiarity with the open model ecosystem and experimentation workflows.',
    examples: [
      'Experimenting with transformer models and open-source AI stacks.',
      'Model evaluation, fine-tuning exploration, and benchmarking.',
      'Rapid prototyping across open model libraries and tooling.'
    ]
  },
  {
    name: 'Perplexity AI',
    short: 'PX',
    category: 'Research AI',
    accent: 'linear-gradient(135deg, rgba(113,214,165,0.18), rgba(36,116,96,0.42))',
    whatItIs: 'Perplexity AI focuses on AI-powered search and research workflows, combining retrieval, summarisation, and answer synthesis from live information sources.',
    whatIKnow: 'I understand the value of AI-powered research in accelerating discovery, surface evaluation, and synthesis of dispersed information using retrieval-first patterns.',
    howUsed: 'It is used for research workflows, competitive analysis, and rapid synthesis of public information and product context.',
    experience: 'Practical awareness of its role in modern research workflows, with a clear understanding of how it complements more structured engineering and product research methods.',
    examples: [
      'AI-assisted research and idea synthesis.',
      'Fast information gathering for product and technical exploration.',
      'Summarisation of public references and current industry trends.'
    ]
  },
  {
    name: 'Windsurf',
    short: 'WS',
    category: 'AI IDE',
    accent: 'linear-gradient(135deg, rgba(115,91,255,0.18), rgba(84,60,180,0.42))',
    whatItIs: 'Windsurf is an AI-driven development environment that blends editor tooling, context awareness, and workflow acceleration to support modern coding teams.',
    whatIKnow: 'I understand the value of AI-first IDE experiences for reducing context switching, accelerating code generation, and improving developer flow in complex environments.',
    howUsed: 'It is used for higher-velocity code editing, idea exploration, and reducing the friction between engineering intent and implementation.',
    experience: 'Conceptual familiarity with AI-native IDE experiences and how they reshape the day-to-day engineering loop.',
    examples: [
      'AI-assisted development flows inside the editor.',
      'Contextual code generation and production iteration.',
      'Reducing the friction of complex implementation tasks.'
    ]
  }
]

const activeToolName = ref('Google Gemini')

const activeTool = computed(() => aiTools.find((tool) => tool.name === activeToolName.value) ?? null)

function toggleTool(name) {
  activeToolName.value = activeToolName.value === name ? null : name
}
</script>
