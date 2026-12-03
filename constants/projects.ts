/* Single source of truth for project content.
 * Used by the featured grid (home), the all-work page and the per-project
 * detail pages. Facts come from the resume master (checked against the
 * project code on 29 Nov 2026). Change a number here and in index.html
 * (JSON-LD) together. */

export interface ProjectSection {
  heading: string;
  body: string[];
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectData {
  slug: string;
  index: string; // "01"
  title: string;
  category: string;
  year: string;
  featured: boolean;
  color?: string; // solid placeholder color for cards (fallback when no cover)
  cover?: string; // cover mockup image (root-relative path in /public)
  tagline: string; // one line for cards
  summary: string; // detail-page hero description
  stack: string[];
  links: ProjectLink[];
  sections: ProjectSection[];
}

export const PROJECTS: ProjectData[] = [
  {
    slug: 'aura',
    index: '01',
    title: 'AURA',
    category: 'On-Device AI Agent',
    year: '2025',
    featured: true,
    color: '#4338CA',
    cover: '/auracoverimage.jpeg',
    tagline: 'Talk to your phone. It does the rest.',
    summary:
      'An open-source Android agent that sees your screen and uses your apps for you, from voice or text. It has 50+ tools, runs on your own AI key, and turns the phone into an MCP server for Claude Code or Cursor. Installed on 539 devices in 64 countries.',
    stack: [
      'Kotlin',
      'Jetpack Compose',
      'Koog',
      'MCP',
      'ONNX · YOLOv8',
      'ML Kit OCR',
      'WebRTC',
      'Gemini Live',
    ],
    links: [
      { label: 'Website', href: 'https://aura-android-use.vercel.app/' },
      { label: 'Source', href: 'https://github.com/Dinesh210805/aura-android-use' },
      { label: 'Download', href: 'https://github.com/Dinesh210805/aura-android-use/releases/latest' },
    ],
    sections: [
      {
        heading: 'The premise',
        body: [
          'Phones are the computers most people carry, yet most AI agents still work them from the outside, through a cable or a cloud. AURA lives on the phone itself and uses apps the way you do: it looks at the screen, taps, types and checks what happened.',
        ],
      },
      {
        heading: 'The first version',
        body: [
          'AURA started in the cloud as a voice-controlled multi-agent system on LangGraph, with LLaMA via Groq and Gemini. It read the screen with YOLOv8 and OCR, planned a route through the UI and acted on it one tap at a time.',
          'OPA/Rego safety policies and a retry loop kept it in check, and it switched between three model providers for cost and uptime. It worked, but it depended on the cloud and on a fragile bridge to the phone.',
        ],
      },
      {
        heading: 'Moving it onto the phone',
        body: [
          'The current version is a Kotlin app built on Koog. It runs a perceive, act, verify loop: it reads the screen with the accessibility tree plus an on-device YOLOv8 icon detector and OCR, picks a numbered element (never raw coordinates), acts, then looks again. A guard stops it from acting before it has looked, catches loops, and won\'t let it report a task as done until the screen confirms it.',
          'You bring your own key for Gemini, Claude, OpenAI, Groq, OpenRouter and others. The same tools are exposed through an MCP server inside the app, so Claude Code or Cursor on your laptop can drive the phone over an encrypted link on your local network after a one-time PIN pairing.',
        ],
      },
      {
        heading: 'Safety',
        body: [
          'Banking and authenticator apps are blocked, PIN and password entry is refused, destructive actions need your confirmation, and every tool call is logged on the device.',
        ],
      },
      {
        heading: 'Where it is now',
        body: [
          'AURA is open source under AGPL. Since the first public release in July 2026 it has been installed on 539 devices in 64 countries, running Android 8.1 to 17. 485 of those devices were active in the last 30 days (install console, 29 Nov 2026).',
        ],
      },
    ],
  },
  {
    slug: 'gravitycargo',
    index: '02',
    title: 'GravitycARgo',
    category: 'Logistics AI · AR',
    year: '2025',
    featured: true,
    color: '#C2410C',
    cover: '/GravitycARgocoverphoto.png',
    tagline: 'Container load plans a loading crew can follow.',
    summary:
      'A container-loading optimiser. Give it a cargo list and it works out where every box goes, respecting weight limits, fragility, stacking and unloading order, then shows the plan in 3D and in AR.',
    stack: ['Python', 'Flask', 'Genetic Algorithm', 'Three.js', 'Flutter', 'Unity AR', 'OSRM'],
    // The GitHub repo is private for now; add { label: 'GitHub', ... } back when it is public.
    links: [],
    sections: [
      {
        heading: 'What it does',
        body: [
          'Upload a CSV or Excel cargo list and pick a container. GravitycARgo plans the load while checking payload, load-bearing limits, fragility, base support, centre of gravity and multi-stop unloading order. A separate validator re-checks every plan, so a bug in the planner can\'t approve its own output.',
        ],
      },
      {
        heading: 'Results',
        body: [
          'A random-key genetic algorithm reaches 77.9% average fill on the 35 standard Bischoff & Ratcliff benchmark cases, with zero hard violations. It also packed a real 144-unit, three-drop road manifest in full.',
        ],
      },
      {
        heading: 'The build',
        body: [
          'A versioned Flask API with JWT auth, job tracking, fleet splitting and PDF export. One JSON plan format feeds a Three.js viewer, a Flutter app and a Unity AR view. About 33,500 lines of code and 422 automated tests.',
          'The first version used Gemini to tune the optimiser for each manifest. Version 2 replaced that with fixed scoring, and now uses an LLM offline to suggest new placement rules, which are sandboxed, benchmarked and kept only after a human reviews them.',
        ],
      },
      {
        heading: 'Recognition',
        body: [
          'Top 105 of 64,000+ entries in the Google Solution Challenge 2025, Top 10 in the Unisys Innovation Program, 2nd runner-up at the Future of Work hackathon, and Top 10 at 0x.day Hacksday.',
        ],
      },
    ],
  },
  {
    slug: 'staybot',
    index: '03',
    title: 'StayBot',
    category: 'AI Travel Assistant',
    year: '2024',
    featured: true,
    color: '#0F766E',
    cover: '/staybotcoverphoto.png',
    tagline: 'One agent, fourteen tools, from question to booking.',
    summary:
      'A travel booking assistant built on one LangGraph agent. It searches 450 stays in Bangkok, London and Cape Town, remembers what you like, and books the one you pick.',
    stack: ['FastAPI', 'LangGraph', 'Groq', 'Pinecone', 'SQLAlchemy', 'Next.js', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/Dinesh210805/StayBot' }],
    sections: [
      {
        heading: 'How it works',
        body: [
          'One LangGraph ReAct agent chooses between 14 tools: semantic search in Pinecone combined with SQL filters, a booking engine that keeps state, saved preferences, weather, places and web search.',
          'To keep tool calling reliable, each turn only shows the model the tools that match what the user is asking for.',
        ],
      },
      {
        heading: 'Keeping it up and safe',
        body: [
          'Groq API keys rotate with cooldowns when a rate limit hits. Input is sanitised, endpoints are rate-limited, and tests cover prompt injection, SQL injection and LIKE-wildcard attacks. An admin view tracks latency, token use and error rate.',
        ],
      },
    ],
  },
  {
    slug: 'ecobot',
    index: '04',
    title: 'EcoBot',
    category: 'Multimodal Waste AI',
    year: '2024',
    featured: true,
    color: '#15803D',
    cover: '/ecobot.png',
    tagline: 'Type it, snap it or say it. Find out which bin it goes in.',
    summary:
      'A waste-sorting assistant. Describe an item, photograph it or say it out loud, and EcoBot tells you its category, the bin colour, how to dispose of it and where.',
    stack: ['FastAPI', 'QLoRA', 'LLaMA 3 8B', 'ChromaDB', 'Groq', 'Gemini API'],
    links: [{ label: 'GitHub', href: 'https://github.com/Dinesh210805/EcoBot' }],
    sections: [
      {
        heading: 'What you get',
        body: [
          'One structured answer: the waste category, bin colour, disposal steps and nearby facilities by pincode. Text, photo and voice input all lead to the same answer format.',
        ],
      },
      {
        heading: 'How it works',
        body: [
          'A fixed classify, retrieve, respond pipeline. I chose it over an agent because it returns consistent JSON every time.',
          'Classification uses LLaMA 3 8B fine-tuned with QLoRA (rank 16, on one T4 GPU) on 641 examples across 7 waste categories, with a larger Groq model as fallback. Retrieval searches disposal guides in ChromaDB and only uses a match above 0.70 similarity; below that it falls back to a live web search.',
        ],
      },
    ],
  },
  {
    slug: 'langlearn',
    index: '05',
    title: 'LangLearn',
    category: 'AI Language Platform',
    year: '2024',
    featured: false,
    color: '#6D28D9',
    cover: '/langlearncoverphoto.png',
    tagline: 'Forty languages, with lessons made from YouTube videos.',
    summary:
      'A language-learning web app for 40+ languages: translation with grammar and cultural notes, an AI tutor, eight exercise types by CEFR level, and lessons built from YouTube captions.',
    stack: ['Flask', 'React', 'TypeScript', 'Groq', 'Web Speech API', 'Docker'],
    links: [
      { label: 'Live', href: 'https://dinesh210805-langlearn.hf.space/' },
      {
        label: 'GitHub',
        href: 'https://github.com/Dinesh210805/Langlearn-Language-Translation-and-Learning-Tool',
      },
    ],
    sections: [
      {
        heading: 'How it works',
        body: [
          'The model\'s lessons are forced into a strict JSON format, and every service has a local fallback, so a bad model response doesn\'t break the page. Voice translation uses the browser\'s built-in speech API, so there is no speech-to-text bill.',
        ],
      },
      {
        heading: 'Lessons from YouTube',
        body: [
          'Paste a YouTube link and LangLearn turns the captions into vocabulary and exercises. It tries manual captions first, then auto-generated ones, then a translation.',
          'It runs on Hugging Face Spaces, deployed through CI.',
        ],
      },
    ],
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);

export const getProject = (slug: string): ProjectData | undefined =>
  PROJECTS.find((p) => p.slug === slug);
