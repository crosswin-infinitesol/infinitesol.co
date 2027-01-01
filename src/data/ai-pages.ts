import type { ExtractedPage } from '@/lib/pages';

export interface AiServicePageEntry {
  slug: string;
  label: string;
  category: string;
  heroImage: string;
  emailSubject: string;
  primaryCtaLabel: string;
  serviceType: string;
  page: ExtractedPage;
}

export interface AgentToolEntry {
  name: string;
  role: string;
  summary: string;
}

export const AI_AGENTS_WE_USE: AgentToolEntry[] = [
  {
    name: 'Cursor',
    role: 'AI-Native IDE',
    summary: 'Multi-file editing, context-aware refactoring, and structured codebase changes reviewed inline by engineers.',
  },
  {
    name: 'Google Antigravity',
    role: 'Agentic Workspace',
    summary: 'Parallel task execution, architecture exploration, verification loops, and end-to-end engineering workflows.',
  },
  {
    name: 'Amazon Kiro',
    role: 'Spec-Driven IDE',
    summary: 'Turns prompts into structured requirements, design specs, sequenced tasks, and automated agent hooks.',
  },
  {
    name: 'Claude Code',
    role: 'Reasoning Agent',
    summary: 'Long-context architecture review, complex debugging, specification execution, and careful multi-step builds.',
  },
  {
    name: 'OpenAI Codex',
    role: 'Sandboxed Coding Agent',
    summary: 'Scoped repository tasks, automated test runs, diff summaries, and repeatable pull-request checks.',
  },
  {
    name: 'GitHub Copilot',
    role: 'In-Editor Assistant',
    summary: 'Fast completions, boilerplate scaffolding, unit-test drafting, and pull-request review support inside CI/Git.',
  },
];

export const AI_SERVICE_PAGES: AiServicePageEntry[] = [
  {
    slug: 'claude-codex-development',
    label: 'Claude & Codex AI Engineering',
    category: 'AI & Data',
    heroImage: '/images/ai-claude-codex.webp',
    emailSubject: 'Claude & Codex engineering enquiry',
    primaryCtaLabel: 'Discuss Claude & Codex',
    serviceType: 'Claude & OpenAI Codex Engineering',
    page: {
      title: 'Claude & OpenAI Codex AI Engineering | InfiniteSol',
      description:
        'Build production AI workflows, document intelligence, tool-calling agents, and sandboxed coding automation powered by Anthropic Claude and OpenAI Codex with human review.',
      sections: [
        {
          eyebrow: 'Claude & OpenAI Codex',
          heading: 'Applied reasoning & engineering automation in one stack',
          headingTag: 'h1',
          blocks: [
            {
              type: 'p',
              text: 'Combine Anthropic Claude for long-context analysis, structured document workflows, and careful reasoning with OpenAI Codex for sandboxed coding tasks, automated PR checks, and internal developer copilots — all governed by clear data boundaries, tests, and human review.',
            },
          ],
        },
        {
          eyebrow: 'Capabilities',
          heading: 'Where Claude & Codex fit into real operations',
          headingTag: 'h2',
          blocks: [
            {
              type: 'p',
              text: 'Rather than forcing one model onto every task, we pair Claude and Codex deliberately across product features and software delivery pipelines based on accuracy, context depth, latency, and security needs.',
            },
            {
              type: 'ul',
              items: [
                'Long-document analysis, policy review, and structured JSON extraction (Claude)',
                'Tool-calling assistants connected safely to ERP, CRM, and internal APIs',
                'Repository-level AGENTS.md / architecture rules guiding AI changes cleanly',
                'Scoped sandboxing for automated coding tasks and test execution (Codex)',
                'Automated pull-request triage, diff summaries, and CI validation checks',
                'Human-in-the-loop approval queues, logging, and evaluation datasets',
              ],
            },
          ],
        },
        {
          eyebrow: 'Delivery process',
          heading: 'Controlled speed from task definition to production',
          headingTag: 'h2',
          blocks: [
            {
              type: 'h3',
              text: 'Scope task & data permissions',
            },
            {
              type: 'p',
              text: 'Define input formats, repository/API boundaries, secrets hygiene, and which actions require human sign-off.',
            },
            {
              type: 'h3',
              text: 'Write specs, prompts & schemas',
            },
            {
              type: 'p',
              text: 'Anchor both Claude and Codex to typed JSON output contracts, coding standards, and clear acceptance criteria.',
            },
            {
              type: 'h3',
              text: 'Evaluate & verify automatically',
            },
            {
              type: 'p',
              text: 'Run real-case evaluation sets for product AI, plus type checks, unit tests, and Playwright E2E checks for code workflows.',
            },
            {
              type: 'h3',
              text: 'Ship with human oversight',
            },
            {
              type: 'p',
              text: 'Release with usage logging, cost guardrails, reviewer feedback loops, and clear merge/approval accountability.',
            },
          ],
        },
        {
          eyebrow: 'Tools powering our workflow',
          heading: 'Agents & AI-native IDEs we use',
          headingTag: 'h2',
          blocks: [
            {
              type: 'h3',
              text: 'Cursor — AI-Native IDE',
            },
            {
              type: 'p',
              text: 'Multi-file editing, context-aware refactoring, and structured codebase changes reviewed inline by engineers.',
            },
            {
              type: 'h3',
              text: 'Google Antigravity — Agentic Workspace',
            },
            {
              type: 'p',
              text: 'Parallel task execution, architecture exploration, verification loops, and end-to-end engineering workflows.',
            },
            {
              type: 'h3',
              text: 'Amazon Kiro — Spec-Driven IDE',
            },
            {
              type: 'p',
              text: 'Turns prompts into structured requirements, design specs, sequenced tasks, and automated agent hooks.',
            },
            {
              type: 'h3',
              text: 'Claude Code — Reasoning Agent',
            },
            {
              type: 'p',
              text: 'Long-context architecture review, complex debugging, specification execution, and careful multi-step builds.',
            },
            {
              type: 'h3',
              text: 'OpenAI Codex — Sandboxed Coding Agent',
            },
            {
              type: 'p',
              text: 'Scoped repository tasks, automated test runs, diff summaries, and repeatable pull-request checks.',
            },
            {
              type: 'h3',
              text: 'GitHub Copilot — In-Editor Assistant',
            },
            {
              type: 'p',
              text: 'Fast completions, boilerplate scaffolding, unit-test drafting, and pull-request review support inside CI/Git.',
            },
          ],
        },
        {
          eyebrow: 'Common questions',
          heading: 'A few things to clarify',
          headingTag: 'h2',
          blocks: [
            {
              type: 'faq_q',
              text: 'When do you use Claude versus OpenAI Codex?',
            },
            {
              type: 'p',
              text: 'We commonly use Claude for deep document reasoning, architectural planning, and careful instruction-following, and Codex for scoped sandboxed code execution, repeatable migrations, and PR automation — validated against your actual workload.',
            },
            {
              type: 'faq_q',
              text: 'Do Claude or Codex replace engineer code review?',
            },
            {
              type: 'p',
              text: 'No. Both accelerate drafting, refactoring, and analysis while engineers remain responsible for architecture, security reviews, and production releases.',
            },
            {
              type: 'faq_q',
              text: 'Can you protect sensitive repositories and business records?',
            },
            {
              type: 'p',
              text: 'Yes. We enforce environment separation, minimal API permissions, scoped sandboxes, and explicit policies defining what data models can access.',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'amazon-kiro-development',
    label: 'Amazon Kiro Development',
    category: 'Engineering',
    heroImage: '/images/ai-amazon-kiro.webp',
    emailSubject: 'Amazon Kiro engineering enquiry',
    primaryCtaLabel: 'Plan a Kiro workflow',
    serviceType: 'Amazon Kiro Spec-Driven Engineering',
    page: {
      title: 'Amazon Kiro Spec-Driven Development | InfiniteSol',
      description:
        'Adopt Amazon Kiro for spec-driven software delivery: structured requirements, technical design docs, sequenced tasks, steering rules, and automated agent hooks.',
      sections: [
        {
          eyebrow: 'Amazon Kiro',
          heading: 'Structured spec-driven engineering with Kiro',
          headingTag: 'h1',
          blocks: [
            {
              type: 'p',
              text: 'Amazon Kiro brings discipline to AI-assisted development by moving cleanly from intent to living specifications — requirements, architecture design, and sequenced implementation tasks backed by automated agent hooks and team steering rules.',
            },
          ],
        },
        {
          eyebrow: 'Capabilities',
          heading: 'How we structure teams around Kiro',
          headingTag: 'h2',
          blocks: [
            {
              type: 'p',
              text: 'InfiniteSol helps engineering teams configure Amazon Kiro across greenfield builds and legacy codebases so every feature ships with clear documentation, consistent conventions, and automated checks.',
            },
            {
              type: 'ul',
              items: [
                'Structured specs: requirements.md, design.md, and sequenced tasks.md',
                'Team steering files encoding architecture, naming, and security rules',
                'Automated agent hooks triggered on file save, test updates, or PR prep',
                'AWS-aligned cloud patterns and infrastructure-as-code workflows',
                'Traceable task execution reviewed step-by-step by senior engineers',
                'Onboarding playbooks uniting Kiro with Cursor, Antigravity, Claude & Codex',
              ],
            },
          ],
        },
        {
          eyebrow: 'Workflow',
          heading: 'Four clear stages inside Amazon Kiro',
          headingTag: 'h2',
          blocks: [
            {
              type: 'h3',
              text: '01 · Requirements capture',
            },
            {
              type: 'p',
              text: 'Convert rough stakeholder notes into crisp user stories, edge cases, and testable acceptance criteria.',
            },
            {
              type: 'h3',
              text: '02 · Design blueprint',
            },
            {
              type: 'p',
              text: 'Document component boundaries, API schemas, data flows, and failure handling before touching application code.',
            },
            {
              type: 'h3',
              text: '03 · Task-by-task build',
            },
            {
              type: 'p',
              text: 'Execute small, reviewable engineering tasks with automated hooks keeping types, tests, and docs synchronized.',
            },
            {
              type: 'h3',
              text: '04 · Verification & handoff',
            },
            {
              type: 'p',
              text: 'Validate every completed task directly against the original requirements before merging to production.',
            },
          ],
        },
        {
          eyebrow: 'Common questions',
          heading: 'A few things to clarify',
          headingTag: 'h2',
          blocks: [
            {
              type: 'faq_q',
              text: 'Does Amazon Kiro only work for AWS-hosted projects?',
            },
            {
              type: 'p',
              text: 'No. While Kiro integrates well with AWS workflows, its spec-driven format, steering rules, and hooks work across standard web, mobile, and cloud repositories.',
            },
            {
              type: 'faq_q',
              text: 'Can Kiro coexist with Cursor, Antigravity, or Claude Code?',
            },
            {
              type: 'p',
              text: 'Yes. Versioned markdown specs, design docs, and steering guidelines stored in Git keep every engineer and AI agent aligned regardless of which IDE they prefer.',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'spec-driven-development',
    label: 'Spec-Driven Development',
    category: 'Engineering',
    heroImage: '/images/ai-spec-driven.webp',
    emailSubject: 'Spec-driven development enquiry',
    primaryCtaLabel: 'Plan a spec-driven build',
    serviceType: 'Spec-Driven AI Software Engineering',
    page: {
      title: 'Spec-Driven Development with AI Agents | InfiniteSol',
      description:
        'Ship predictable, maintainable software using spec-driven development: clear written requirements, typed contracts, automated tests, and AI-assisted delivery.',
      sections: [
        {
          eyebrow: 'Spec-driven engineering',
          heading: 'Write the contract first. Ship faster with confidence.',
          headingTag: 'h1',
          blocks: [
            {
              type: 'p',
              text: 'Ad-hoc prompting produces brittle code. Spec-driven development anchors Claude, Codex, Amazon Kiro, Cursor, Antigravity, and human engineers to one clear source of truth — written requirements, data models, API contracts, and testable acceptance criteria.',
            },
          ],
        },
        {
          eyebrow: 'Core pillars',
          heading: 'Turning ambiguity into executable blueprints',
          headingTag: 'h2',
          blocks: [
            {
              type: 'p',
              text: 'Whether building a greenfield platform or modernizing legacy software, clear specifications reduce rework, align stakeholders early, and make AI-assisted coding dramatically more reliable.',
            },
            {
              type: 'ul',
              items: [
                'Structured functional specs with explicit scope and non-goals',
                'API contracts (OpenAPI / TypeScript types) and database schemas first',
                'Testable acceptance criteria mapped directly to automated QA checks',
                'Architecture decision records (ADRs) guiding both humans and agents',
                'Repository steering rules so AI tools follow real project standards',
                'Traceable milestones from spec approval to verified deployment',
              ],
            },
          ],
        },
        {
          eyebrow: 'Delivery lifecycle',
          heading: 'Four disciplined gates from idea to production',
          headingTag: 'h2',
          blocks: [
            {
              type: 'h3',
              text: '01 · Specify',
            },
            {
              type: 'p',
              text: 'Capture user flows, edge cases, data boundaries, roles, and success checks in concise versioned markdown specs.',
            },
            {
              type: 'h3',
              text: '02 · Plan & contract',
            },
            {
              type: 'p',
              text: 'Define module boundaries, API payloads, state flows, and integration contracts before writing implementation code.',
            },
            {
              type: 'h3',
              text: '03 · Implement with agents + engineers',
            },
            {
              type: 'p',
              text: 'Break specs into reviewable tasks executed transparently with human architecture oversight and modern coding agents.',
            },
            {
              type: 'h3',
              text: '04 · Verify against the spec',
            },
            {
              type: 'p',
              text: 'Run type checks, integration tests, and Playwright E2E checks directly tied to the original acceptance criteria.',
            },
          ],
        },
        {
          eyebrow: 'Common questions',
          heading: 'A few things to clarify',
          headingTag: 'h2',
          blocks: [
            {
              type: 'faq_q',
              text: 'Does writing specs slow down delivery?',
            },
            {
              type: 'p',
              text: 'Concise, structured specs usually save significant time by catching mismatches before coding begins and giving AI coding agents exact boundaries on the first pass.',
            },
            {
              type: 'faq_q',
              text: 'Can you introduce spec-driven workflows to an existing team?',
            },
            {
              type: 'p',
              text: 'Yes. We can start on one upcoming feature or module, establish lightweight spec templates, repo guidelines, and automated verification checks your team can reuse.',
            },
            {
              type: 'faq_q',
              text: 'Which agentic IDEs work best with spec-driven delivery?',
            },
            {
              type: 'p',
              text: 'Amazon Kiro, Cursor, Google Antigravity, Claude Code, and OpenAI Codex all benefit directly from clear, versioned markdown specs in Git.',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'ai-driven-development-lifecycle',
    label: 'AI-Driven Development Lifecycle (AI-DLC)',
    category: 'Engineering',
    heroImage: '/images/ai-dlc.webp',
    emailSubject: 'AI-DLC engineering enquiry',
    primaryCtaLabel: 'Plan an AI-DLC workflow',
    serviceType: 'AI-Driven Development Lifecycle (AI-DLC)',
    page: {
      title: 'AI-Driven Development Lifecycle (AI-DLC) | InfiniteSol',
      description:
        'Adopt an AI-Driven Development Lifecycle (AI-DLC) uniting human architecture review, structured planning, automated verification, and AI-assisted delivery across every release.',
      sections: [
        {
          eyebrow: 'AI-Driven Development Lifecycle',
          heading: 'AI embedded across every phase with human oversight',
          headingTag: 'h1',
          blocks: [
            {
              type: 'p',
              text: 'AI-DLC redesigns the traditional software lifecycle around short, structured cycles where AI accelerates discovery, design, implementation, testing, and documentation — while engineers stay accountable for architecture, security, and release decisions.',
            },
          ],
        },
        {
          eyebrow: 'Lifecycle pillars',
          heading: 'Where AI-DLC strengthens software delivery',
          headingTag: 'h2',
          blocks: [
            {
              type: 'p',
              text: 'Rather than scattering disconnected AI tools across developers, AI-DLC connects planning artifacts, coding context, automated checks, and operational feedback into one repeatable loop.',
            },
            {
              type: 'ul',
              items: [
                'AI-assisted requirement breakdown into clear, testable work units',
                'Shared architectural context, ADRs, and typed API contracts',
                'Coordinated implementation sprints with explicit human review gates',
                'Automated unit, integration, type-check, and Playwright E2E validation',
                'Living technical docs and changelogs kept aligned with the codebase',
                'Post-release telemetry and feedback feeding the next planning cycle',
              ],
            },
          ],
        },
        {
          eyebrow: 'Cycle rhythm',
          heading: 'Four stages of a disciplined AI-DLC sprint',
          headingTag: 'h2',
          blocks: [
            {
              type: 'h3',
              text: '01 · Inception & intent',
            },
            {
              type: 'p',
              text: 'Clarify business goals, constraints, data permissions, and acceptance criteria with stakeholders before code begins.',
            },
            {
              type: 'h3',
              text: '02 · Architectural planning',
            },
            {
              type: 'p',
              text: 'Break the initiative into bounded modules, contracts, and reviewable tasks guided by engineering leads.',
            },
            {
              type: 'h3',
              text: '03 · Guided construction',
            },
            {
              type: 'p',
              text: 'Use Claude Code, Codex, Amazon Kiro, Cursor, and Antigravity inside scoped sandboxes to build, test, and refine rapidly.',
            },
            {
              type: 'h3',
              text: '04 · Verification & operations',
            },
            {
              type: 'p',
              text: 'Validate against security, performance, and functional checks, deploy transparently, and feed learnings back.',
            },
          ],
        },
        {
          eyebrow: 'Common questions',
          heading: 'A few things to clarify',
          headingTag: 'h2',
          blocks: [
            {
              type: 'faq_q',
              text: 'How is AI-DLC different from simply using an AI coding assistant?',
            },
            {
              type: 'p',
              text: 'Individual assistants speed up isolated edits. AI-DLC structures the entire lifecycle — planning, specs, verification gates, reviews, and release workflows — around reliable collaboration between engineers and AI.',
            },
            {
              type: 'faq_q',
              text: 'Can AI-DLC fit into our existing Agile or CI/CD setup?',
            },
            {
              type: 'p',
              text: 'Yes. We introduce AI-DLC incrementally alongside your current Git branching, pull-request reviews, issue tracker, and automated CI checks.',
            },
          ],
        },
      ],
    },
  },
  {
    slug: 'multi-agent-development',
    label: 'Agentic & Multi-Agent-Driven Development',
    category: 'AI & Data',
    heroImage: '/images/ai-multi-agent.webp',
    emailSubject: 'Multi-agent development enquiry',
    primaryCtaLabel: 'Plan a multi-agent system',
    serviceType: 'Agentic & Multi-Agent AI Engineering',
    page: {
      title: 'Agentic & Multi-Agent-Driven Development | InfiniteSol',
      description:
        'Design coordinated multi-agent AI systems and agentic engineering workflows with clear role boundaries, scoped tool access, evaluations, and human-in-the-loop controls.',
      sections: [
        {
          eyebrow: 'Agentic & multi-agent engineering',
          heading: 'Coordinated specialist agents built for complex tasks',
          headingTag: 'h1',
          blocks: [
            {
              type: 'p',
              text: 'Complex workflows rarely fit into a single prompt. Multi-agent systems split work across focused, permission-scoped agents — such as planning, research, coding, verification, and review — orchestrated with clear handoffs and human oversight.',
            },
          ],
        },
        {
          eyebrow: 'Capabilities',
          heading: 'Practical agentic systems with clear boundaries',
          headingTag: 'h2',
          blocks: [
            {
              type: 'p',
              text: 'We build multi-agent architectures for both software engineering automation and operational business workflows where reliability, traceability, and safety matter.',
            },
            {
              type: 'ul',
              items: [
                'Orchestrator-worker and specialist agent role architectures',
                'Shared state, structured message contracts, and audit trails',
                'Scoped API & tool access with least-privilege read/write controls',
                'Dedicated critic / verification agents running tests and policy checks',
                'Human-in-the-loop pause and approval gates for sensitive steps',
                'Loop guards, token budgets, timeouts, and observability dashboards',
              ],
            },
          ],
        },
        {
          eyebrow: 'Design principles',
          heading: 'Controlled autonomy from prototype to production',
          headingTag: 'h2',
          blocks: [
            {
              type: 'h3',
              text: 'Start simple, split intentionally',
            },
            {
              type: 'p',
              text: 'Introduce multiple agents only when distinct tools, contexts, or review responsibilities clearly benefit from separation.',
            },
            {
              type: 'h3',
              text: 'Isolate permissions per role',
            },
            {
              type: 'p',
              text: 'Give each agent only the APIs, documents, and repository access needed for its specific job.',
            },
            {
              type: 'h3',
              text: 'Verify every handoff',
            },
            {
              type: 'p',
              text: 'Validate inter-agent outputs with typed schemas, deterministic checks, and automated tests before continuing.',
            },
            {
              type: 'h3',
              text: 'Trace & bound execution',
            },
            {
              type: 'p',
              text: 'Log full decision paths, cap retries and costs, and route ambiguous or high-risk actions to human reviewers.',
            },
          ],
        },
        {
          eyebrow: 'Common questions',
          heading: 'A few things to clarify',
          headingTag: 'h2',
          blocks: [
            {
              type: 'faq_q',
              text: 'Do all AI applications need a multi-agent architecture?',
            },
            {
              type: 'p',
              text: 'No. A single well-prompted workflow is often simpler and cheaper. We recommend multi-agent orchestration when tasks genuinely require parallel research, isolated permissions, or independent verification steps.',
            },
            {
              type: 'faq_q',
              text: 'Can multi-agent systems combine Claude, Codex, and different IDEs?',
            },
            {
              type: 'p',
              text: 'Yes. Specialist roles can route to whichever model or agentic tool fits best for reasoning, coding, or verification, unified through typed contracts and versioned specs.',
            },
          ],
        },
      ],
    },
  },
];

export const AI_SERVICE_MAP = Object.fromEntries(
  AI_SERVICE_PAGES.map((item) => [item.slug, item])
) as Record<string, AiServicePageEntry>;
