export const AI_TOOLBOX_FILTERS = [
  'All',
  'AI Models',
  'Development',
  'Frameworks',
  'Automation',
  'Infrastructure'
]

export const AI_TOOLBOX_ITEMS = [
  {
    id: 'google-gemini',
    name: 'Google Gemini',
    categoryLabel: 'AI Model',
    categories: ['AI Models'],
    usageType: 'Project Implementation',
    whatItDoes:
      'A multimodal AI model family from Google capable of reasoning across text, code, images, and long-form documents with structured output support.',
    howIUseIt:
      'I integrate the Gemini API into FastAPI backends to power document intelligence, context-aware chat, and structured compliance recommendations in live applications.',
    projects: [
      {
        name: 'Nivora AI',
        status: 'Implemented',
        description:
          'Vue 3 and FastAPI AI workspace integrating the Gemini API and Gmail for context-aware chat, document synthesis, and email workflows.'
      },
      {
        name: 'AI Accessibility Compliance Automation Platform',
        status: 'Implemented',
        description:
          'Full-stack compliance platform for HTML, PDF, and DOCX documents using AI-assisted analysis, automation, and reporting.'
      },
      {
        name: 'AI Cloud Security Auditor',
        status: 'Implemented',
        description:
          'FastAPI cloud security analysis platform pairing AWS auditing with AI-powered remediation recommendations.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'Multimodal AI',
      'Gemini API',
      'Long Context',
      'Structured Output',
      'Document Analysis'
    ]
  },
  {
    id: 'claude',
    name: 'Claude',
    categoryLabel: 'AI Model',
    categories: ['AI Models'],
    usageType: 'Engineering Workflow',
    whatItDoes:
      'Anthropic’s reasoning-oriented AI model family built for careful technical analysis, long-context synthesis, and nuanced code and specification review.',
    howIUseIt:
      'I use Claude as a structured thinking partner to break down ambiguous product requirements, review backend architectures, and refine edge-case handling before coding.',
    projects: [],
    practiceNote:
      'Used in my engineering design and architecture review workflow rather than embedded as a runtime model in the listed projects.',
    capabilities: [
      'Deep Reasoning',
      'Architecture Review',
      'Specification Design',
      'Code Analysis',
      'Long Context'
    ]
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    categoryLabel: 'Development',
    categories: ['Development'],
    usageType: 'Development & Experimentation',
    whatItDoes:
      'An agentic terminal coding assistant that reads repository context, executes shell workflows, and assists with multi-file implementation and debugging.',
    howIUseIt:
      'I apply terminal-based coding agents during codebase exploration, multi-file refactoring, and fast test-and-fix loops while reviewing every diff manually.',
    projects: [],
    practiceNote:
      'Used in local development workflows and agentic CLI experimentation rather than as a deployed application dependency.',
    capabilities: [
      'CLI Coding Agent',
      'Repository Context',
      'Multi-File Refactors',
      'Debugging Loops',
      'Terminal Workflow'
    ]
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    categoryLabel: 'AI Model',
    categories: ['AI Models'],
    usageType: 'Daily Workflow',
    whatItDoes:
      'OpenAI’s conversational AI assistant for rapid ideation, technical problem framing, code explanation, and quick exploration across software topics.',
    howIUseIt:
      'I use ChatGPT for fast brainstorming, validating API design trade-offs, and exploring unfamiliar libraries before writing production implementations.',
    projects: [],
    practiceNote:
      'Used as a daily ideation and problem-solving assistant across engineering work rather than shipped inside a product runtime.',
    capabilities: [
      'Rapid Ideation',
      'Problem Framing',
      'API Exploration',
      'Code Prototyping',
      'Technical Synthesis'
    ]
  },
  {
    id: 'openai-models',
    name: 'OpenAI Models',
    categoryLabel: 'AI Model',
    categories: ['AI Models'],
    usageType: 'Architecture & Prototyping',
    whatItDoes:
      'OpenAI’s suite of foundation and reasoning models accessed via API for function calling, semantic embeddings, and structured JSON generation.',
    howIUseIt:
      'I work with OpenAI model APIs when prototyping tool-calling assistants, embedding pipelines, and structured extraction flows, comparing cost and latency trade-offs.',
    projects: [
      {
        name: 'Omni-Channel Support Copilot',
        status: 'Architecture Concept',
        description:
          'AI support assistant concept combining LangGraph orchestration, RAG retrieval over Chroma, and human-in-the-loop escalation.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'Function Calling',
      'Structured Outputs',
      'Embeddings',
      'Reasoning Models',
      'API Integration'
    ]
  },
  {
    id: 'google-antigravity',
    name: 'Google Antigravity',
    categoryLabel: 'Development',
    categories: ['Development', 'Automation'],
    usageType: 'Active Engineering Workflow',
    whatItDoes:
      'An agentic AI development platform uniting coordinated coding agents, terminal execution, and live browser verification inside one workflow.',
    howIUseIt:
      'I use Google Antigravity in active frontend and full-stack building to scaffold isolated components, iterate on editorial UI details, and validate responsive behavior.',
    projects: [],
    practiceNote:
      'Actively used in my development environment for UI engineering, component refactoring, and rapid product prototyping.',
    capabilities: [
      'Agentic IDE',
      'Task Orchestration',
      'UI Engineering',
      'Browser Verification',
      'Rapid Prototyping'
    ]
  },
  {
    id: 'cursor-ai',
    name: 'Cursor AI',
    categoryLabel: 'Development',
    categories: ['Development'],
    usageType: 'Development Workflow',
    whatItDoes:
      'An AI-native code editor that indexes whole repositories to provide context-aware completions, targeted inline edits, and multi-file agent assistance.',
    howIUseIt:
      'I use Cursor AI when building across full-stack Vue 3, Next.js, and FastAPI repositories to navigate cross-file dependencies and speed up feature implementation.',
    projects: [
      {
        name: 'Nivora AI',
        status: 'Dev Workflow',
        description:
          'Assisted across Vue 3 frontend views and FastAPI service modules during rapid full-stack iteration.'
      },
      {
        name: 'AI Cloud Security Auditor',
        status: 'Dev Workflow',
        description:
          'Used to accelerate FastAPI route scaffolding and security audit UI components.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'Codebase Indexing',
      'Inline Edits',
      'Agent Mode',
      'Cross-File Context',
      'Fast Iteration'
    ]
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    categoryLabel: 'Development',
    categories: ['Development'],
    usageType: 'Development Workflow',
    whatItDoes:
      'GitHub’s AI pair programmer delivering inline code completions, contextual explanations, and pull-request support inside standard editors.',
    howIUseIt:
      'I rely on GitHub Copilot for low-friction inline autocomplete and repetitive data transformations while keeping core system architecture manually engineered.',
    projects: [
      {
        name: 'AI Accessibility Compliance Automation Platform',
        status: 'Dev Workflow',
        description:
          'Supported day-to-day implementation of HTML, PDF, and DOCX parsing utilities and reporting views.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'Inline Completions',
      'IDE Integration',
      'Boilerplate Speedup',
      'Code Explanation',
      'GitHub Workflow'
    ]
  },
  {
    id: 'groq',
    name: 'Groq',
    categoryLabel: 'Infrastructure',
    categories: ['Infrastructure'],
    usageType: 'Experimentation & Learning',
    whatItDoes:
      'High-speed LLM inference infrastructure built on LPU hardware to serve open-weights models with minimal time-to-first-token.',
    howIUseIt:
      'I experiment with Groq’s API when testing latency-sensitive conversational interfaces where instant streaming responsiveness is critical to user experience.',
    projects: [],
    practiceNote:
      'Explored through inference benchmarking and fast-response prototypes rather than a production project deployment.',
    capabilities: [
      'Low-Latency Inference',
      'High Throughput',
      'Open-Weights API',
      'Streaming UX',
      'Speed Benchmarking'
    ]
  },
  {
    id: 'ollama',
    name: 'Ollama',
    categoryLabel: 'Infrastructure',
    categories: ['Infrastructure'],
    usageType: 'Experimentation & Learning',
    whatItDoes:
      'A local model runtime for downloading, running, and serving open-source LLMs directly on local hardware via a lightweight REST interface.',
    howIUseIt:
      'I use Ollama in local sandboxes to test open-source models offline, evaluate prompt behavior privately, and prototype RAG flows without cloud API calls.',
    projects: [],
    practiceNote:
      'Used for local R&D experimentation and privacy-first model testing rather than hosted production workloads.',
    capabilities: [
      'Local Inference',
      'Open-Source LLMs',
      'Privacy-First',
      'Offline Prototyping',
      'Local REST API'
    ]
  },
  {
    id: 'langchain',
    name: 'LangChain',
    categoryLabel: 'Framework',
    categories: ['Frameworks'],
    usageType: 'Project Implementation',
    whatItDoes:
      'A composable framework for building LLM applications by connecting prompt templates, document loaders, vector retrievers, and tool interfaces.',
    howIUseIt:
      'I use LangChain to structure retrieval-augmented generation pipelines, process multi-format documents, and wire models cleanly to vector stores.',
    projects: [
      {
        name: 'Nivora AI',
        status: 'Implemented',
        description:
          'Structures document indexing and RAG retrieval pipelines inside the Vue 3 and FastAPI AI workspace.'
      },
      {
        name: 'Omni-Channel Support Copilot',
        status: 'Architecture Concept',
        description:
          'Designed as the retrieval and prompt-chaining layer connecting Chroma vector search with support reasoning.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'RAG Pipelines',
      'Prompt Chaining',
      'Document Loaders',
      'Vector Retrieval',
      'Tool Calling'
    ]
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    categoryLabel: 'Framework',
    categories: ['Frameworks', 'Automation'],
    usageType: 'Project Implementation & Concept',
    whatItDoes:
      'A stateful agent orchestration framework that models multi-step AI workflows as directed graphs with explicit state, branching, and human checkpoints.',
    howIUseIt:
      'I use LangGraph when workflows require deterministic routing, shared execution state, tool retries, and human-in-the-loop review rather than flat prompts.',
    projects: [
      {
        name: 'Nivora AI',
        status: 'Implemented',
        description:
          'Orchestrates multi-step assistant routing across workspace chat and Gmail-integrated email tasks.'
      },
      {
        name: 'Omni-Channel Support Copilot',
        status: 'Architecture Concept',
        description:
          'Core stateful graph coordinating RAG context lookup, Chroma retrieval, and human-in-the-loop escalation.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'Stateful Graphs',
      'Agent Orchestration',
      'Human-in-the-Loop',
      'Conditional Routing',
      'Memory Control'
    ]
  },
  {
    id: 'mcp',
    name: 'Model Context Protocol (MCP)',
    categoryLabel: 'Protocol & Framework',
    categories: ['Frameworks', 'Infrastructure'],
    usageType: 'Project Implementation',
    whatItDoes:
      'An open protocol standardizing how AI models and agents discover, authorize, and interact with external tools, APIs, and context providers.',
    howIUseIt:
      'I apply MCP patterns to separate agent reasoning from backend capabilities, giving AI workflows typed, auditable tool access instead of brittle custom glue code.',
    projects: [
      {
        name: 'AI Cloud Security Auditor',
        status: 'Implemented',
        description:
          'Built an MCP orchestration layer coordinating AI security agents with AWS auditing tools and compliance guardrails.'
      }
    ],
    practiceNote: null,
    capabilities: [
      'Standardized Tooling',
      'Context Exposure',
      'Agent Guardrails',
      'Schema-Driven APIs',
      'Interoperability'
    ]
  },
  {
    id: 'n8n',
    name: 'n8n AI Automation',
    categoryLabel: 'Automation',
    categories: ['Automation'],
    usageType: 'Experimentation & Learning',
    whatItDoes:
      'A node-based workflow automation platform combining webhooks, scheduled triggers, API integrations, and AI agent nodes in visual pipelines.',
    howIUseIt:
      'I explore n8n to prototype event-driven operational automations—linking webhooks, external services, and LLM classification steps without custom cron glue.',
    projects: [],
    practiceNote:
      'Evaluated in standalone automation prototypes and webhook-orchestration experiments rather than a shipped portfolio app.',
    capabilities: [
      'Visual Workflows',
      'Webhook Triggers',
      'API Orchestration',
      'AI Agent Nodes',
      'Operational Automation'
    ]
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    categoryLabel: 'Voice AI',
    categories: ['AI Models'],
    usageType: 'Experimentation & Learning',
    whatItDoes:
      'A voice AI and speech synthesis platform delivering lifelike text-to-speech, expressive voice modulation, and low-latency audio APIs.',
    howIUseIt:
      'I study and test ElevenLabs voice APIs to understand natural speech UX, audio narration quality, and accessible voice interfaces for AI products.',
    projects: [],
    practiceNote:
      'Explored through audio UX prototyping and speech-synthesis evaluation rather than a production deployment.',
    capabilities: [
      'Text-to-Speech',
      'Natural Prosody',
      'Voice APIs',
      'Audio Narration',
      'Accessible Interfaces'
    ]
  },
  {
    id: 'hugging-face',
    name: 'Hugging Face',
    categoryLabel: 'Open Models & Infra',
    categories: ['Infrastructure', 'AI Models'],
    usageType: 'Experimentation & Learning',
    whatItDoes:
      'The open-source AI ecosystem for discovering pretrained weights, datasets, embedding models, and Transformers-based inference tooling.',
    howIUseIt:
      'I use Hugging Face to research open-weights models, compare embedding benchmarks for retrieval tasks, and learn practical ML trade-offs outside closed APIs.',
    projects: [],
    practiceNote:
      'Used for open-model research, embedding evaluation, and ML learning outside shipped production apps.',
    capabilities: [
      'Open-Weights Hub',
      'Transformers',
      'Embedding Models',
      'Model Benchmarks',
      'Datasets'
    ]
  },
  {
    id: 'perplexity-ai',
    name: 'Perplexity AI',
    categoryLabel: 'Research AI',
    categories: ['AI Models'],
    usageType: 'Engineering Research',
    whatItDoes:
      'An AI research and answer engine combining live web retrieval with citation-backed synthesis for fast, verifiable technical discovery.',
    howIUseIt:
      'I use Perplexity AI during technical discovery to verify updated SDK docs, compare architecture options, and trace primary sources before implementation.',
    projects: [],
    practiceNote:
      'Used as a research and verification tool during project planning and continuous learning.',
    capabilities: [
      'Grounded Search',
      'Source Citations',
      'Technical Research',
      'Live Retrieval',
      'Fast Synthesis'
    ]
  },
  {
    id: 'windsurf',
    name: 'Windsurf',
    categoryLabel: 'Development',
    categories: ['Development'],
    usageType: 'Workflow Exploration',
    whatItDoes:
      'An AI-native IDE built around continuous repository awareness and agentic flows connecting edits, terminal commands, and debugging context.',
    howIUseIt:
      'I explore Windsurf alongside Cursor and Antigravity to evaluate how different AI editors handle multi-file refactoring and developer flow.',
    projects: [],
    practiceNote:
      'Explored through personal coding workflow trials and AI-native IDE comparisons.',
    capabilities: [
      'AI-Native IDE',
      'Flow Context',
      'Agentic Editing',
      'Codebase Awareness',
      'Developer Experience'
    ]
  }
]
