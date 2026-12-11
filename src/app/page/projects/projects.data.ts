/*
 * Project content — every statement below was checked against the
 * repository source code on GitHub (github.com/Mohamedaminesaadd)
 * or the HPIS internship report. Nothing planned is listed as built.
 * Kept deliberately short: one sentence + at most 3 bullets.
 */

export type ProjectStatus = 'completed' | 'in-progress' | 'learning';

export type ProjectGroup = 'flagship' | 'featured' | 'other' | 'learning';

export type ProjectTone = 'blue' | 'green' | 'sky' | 'purple' | 'navy';

export interface ProjectVideo {
  src: string;
  /** Still frame from the video itself, shown before playback. */
  poster?: string;
  title: string;
  caption: string;
  /** Running time, as m:ss. */
  duration?: string;
  width: number;
  height: number;
}

export interface ProjectDetail {
  heading: string;
  items: string[];
}

export interface RoadmapStep {
  label: string;
  done: boolean;
}

export interface Project {
  id: string;
  group: ProjectGroup;
  tone: ProjectTone;

  /** Code-window header, as in the original cards. */
  fileName: string;
  fileIcon: string;

  title: string;
  context?: string;
  status: ProjectStatus;
  statusLabel: string;

  summary: string;

  /** What is actually implemented (short). */
  highlights?: string[];

  /** Future objectives — shown separately, never as done. */
  planned?: string[];

  /** Step bar on the wide card (EVA-Guard: its detection pipeline). */
  roadmap?: RoadmapStep[];
  /** Accessible name of the step bar. */
  roadmapLabel?: string;

  /** Wide card: titled columns (replaces the built / planned columns). */
  details?: ProjectDetail[];

  tags: string[];
  codeUrl: string;
  video?: ProjectVideo;
}


const GH = 'https://github.com/Mohamedaminesaadd';


export const PROJECTS: Project[] = [

  /* ---------------- FLAGSHIP ---------------- */

  {
    id: 'eva-guard',
    group: 'flagship',
    tone: 'navy',
    fileName: 'monitoring-rust/src/main.rs',
    fileIcon: 'simple-icons:rust',
    title: 'EVA-Guard',
    context: 'Ethereum node security · Rust · ML · AI agents',
    status: 'completed',
    statusLabel: 'Completed',
    summary:
      'Security monitoring for a private Ethereum testnet of 5 Geth + Lighthouse nodes. A Rust engine collects node metrics, an ML model flags RPC flooding and eclipse attacks, and AI agents investigate each alert.',
    roadmapLabel: 'Detection pipeline',
    roadmap: [
      { label: 'Kurtosis testnet', done: true },
      { label: 'Rust monitoring', done: true },
      { label: 'ML detection', done: true },
      { label: 'AI investigation', done: true },
      { label: 'Dashboard', done: true }
    ],
    details: [
      {
        heading: 'Monitoring engine',
        items: [
          'Async Rust collectors: Geth, beacon, validator and host metrics',
          'Scripted RPC flooding and eclipse attacks on the testnet',
          'Missing data stays null, never 0'
        ]
      },
      {
        heading: 'ML detection',
        items: [
          'Logistic regression on 69 node features',
          'Normal · RPC flooding · eclipse: 95.6 % accuracy on a held-out session',
          'Live predictions served by FastAPI'
        ]
      },
      {
        heading: 'AI investigation',
        items: [
          'Hypothesis and confirmation agents (LangGraph, local Ollama)',
          'RAG over Geth, devp2p, Lighthouse and attack papers (Chroma)',
          'Angular dashboard: nodes, alerts, incidents, reports'
        ]
      }
    ],
    tags: ['Rust', 'Tokio', 'Ethereum', 'Kurtosis', 'scikit-learn', 'FastAPI', 'LangGraph', 'Angular'],
    codeUrl: `${GH}/EVA-Guard_Project/tree/kurtosis_dev`,
    video: {
      src: 'media/eva-guard/demo.mp4',
      duration: '6:33',
      poster: 'media/eva-guard/poster.jpg',
      title: 'Project Demonstration',
      caption: 'With audio · testnet launch, live monitoring, ML alerts, AI incident investigation',
      width: 1920,
      height: 1080
    }
  },


  /* ---------------- FEATURED ---------------- */

  {
    id: 'fogshield',
    group: 'featured',
    tone: 'sky',
    fileName: 'fog_agent/voting/voting_engine.py',
    fileIcon: 'mdi:server-security',
    title: 'FogShield',
    context: 'Decentralised security monitoring for fog nodes',
    status: 'completed',
    statusLabel: 'Completed',
    summary:
      'Each fog node detects suspicious activity on its own, then its peers vote on the alert. No central server.',
    highlights: [
      'Suricata and Zeek collectors, rule-based local detection',
      'Peer-to-peer voting over WireGuard (quorum + majority)',
      'Angular dashboard: nodes, events, alerts, votes, health'
    ],
    tags: ['Python', 'FastAPI', 'Suricata', 'Zeek', 'WireGuard', 'SQLite', 'Angular'],
    codeUrl: `${GH}/Fog_cybersecurity_system`,
    video: {
      src: 'media/fogshield/demo.mp4',
      duration: '5:32',
      poster: 'media/fogshield/poster.jpg',
      title: 'Project Demonstration',
      caption: 'No audio · 3 fog nodes: overview, alerts, events, voting rounds, health',
      width: 1920,
      height: 960
    }
  },

  {
    id: 'aisec',
    group: 'featured',
    tone: 'purple',
    fileName: 'aisec_worker/workflow',
    fileIcon: 'mdi:shield-search',
    title: 'AISec',
    context: 'AI-assisted API security testing',
    status: 'completed',
    statusLabel: 'Completed',
    summary:
      'Seven AI agents plan API security tests on isolated lab targets. Code enforces the scope, and a human approves before anything runs.',
    highlights: [
      'CrewAI agents on a local Ollama model',
      'Scope, payload and rate-limit policy with a hash-chained audit log',
      'Results compared with OWASP ZAP; PDF and JSON reports'
    ],
    tags: ['Python', 'CrewAI', 'Ollama', 'FastAPI', 'PostgreSQL', 'OWASP ZAP', 'React'],
    codeUrl: `${GH}/test_qualite_project`,
    video: {
      src: 'media/aisec/demo.mp4',
      duration: '4:43',
      poster: 'media/aisec/poster.jpg',
      title: 'Project Demonstration',
      caption: 'No audio · OpenAPI import, agent workflow, test plan, approval, report',
      width: 1920,
      height: 1080
    }
  },

  {
    id: 'hpis',
    group: 'featured',
    tone: 'purple',
    fileName: 'hpis/backend/main.py',
    fileIcon: 'mdi:heart-pulse',
    title: 'HPIS',
    context: 'Internship project · 2025–2026',
    status: 'completed',
    statusLabel: 'Completed',
    summary:
      'ESP32 wearable and distributed AI backend for athlete stress detection.',
    highlights: [
      'Live ECG streamed over WebSocket',
      'Kafka · RabbitMQ · Cassandra · Redis pipeline',
      'XGBoost stress model (WESAD) served by FastAPI'
    ],
    tags: ['ESP32', 'FastAPI', 'XGBoost', 'Kafka', 'Docker', 'Angular'],
    codeUrl: `${GH}/HIPS`
  },

  {
    id: 'fitness',
    group: 'featured',
    tone: 'navy',
    fileName: 'ai-fitness-coach/main_coach.py',
    fileIcon: 'mdi:run',
    title: 'AI Fitness Coach',
    context: 'Computer vision',
    status: 'completed',
    statusLabel: 'Completed',
    summary:
      'Webcam coach that counts reps and corrects posture in real time.',
    highlights: [
      'MediaPipe pose tracking',
      'Squats, push-ups, leg raises, bridges',
      'Fuzzy-logic scoring with voice feedback'
    ],
    tags: ['Python', 'OpenCV', 'MediaPipe', 'scikit-fuzzy'],
    codeUrl: `${GH}/AI-Fitness-Coach-Setup-Dependencies`
  },

  {
    id: 'pv-platform',
    group: 'featured',
    tone: 'blue',
    fileName: 'pv-manager/Frontend/src/app',
    fileIcon: 'mdi:solar-panel',
    title: 'Photovoltaic Management Platform',
    context: 'Web platform',
    status: 'completed',
    statusLabel: 'Completed',
    summary:
      'Manages solar installation projects, tasks and technician teams.',
    highlights: [
      'Role-based spaces with JWT auth',
      'Dashboard, Gantt planning, task tracking',
      'XGBoost task-duration prediction'
    ],
    tags: ['Angular', 'Node.js', 'Express', 'MongoDB', 'FastAPI', 'XGBoost'],
    codeUrl: `${GH}/platefome-de-gestion-de-travaill-dans-les-project-photopholtiaque`,
    video: {
      src: 'media/pv/demo.mp4',
      poster: 'media/pv/poster.jpg',
      duration: '1:33',
      title: 'Project Demonstration',
      caption: 'No audio · dashboard, projects, tasks, Gantt, technician view',
      width: 1440,
      height: 670
    }
  },


  /* ---------------- OTHER TECHNICAL PROJECTS ---------------- */

  {
    id: 'twitter',
    group: 'other',
    tone: 'purple',
    fileName: 'hadoop/mapper.py',
    fileIcon: 'simple-icons:apachehadoop',
    title: 'Big Data Twitter Analysis',
    status: 'completed',
    statusLabel: 'Completed',
    summary: 'Hashtag trends from scraped tweets, processed with MapReduce on a 3-node Hadoop cluster.',
    tags: ['Hadoop', 'Python', 'Flask', 'Angular'],
    codeUrl: `${GH}/Big-Data-Twitter-Analysis-System-using-Hadoop`
  },

  {
    id: 'invoice',
    group: 'other',
    tone: 'blue',
    fileName: 'facture_data/main.py',
    fileIcon: 'mdi:file-document-outline',
    title: 'Invoice Data Extraction AI',
    status: 'completed',
    statusLabel: 'Completed',
    summary: 'Extracts invoice fields with Tesseract OCR and the Donut transformer.',
    tags: ['Python', 'Tesseract', 'Donut', 'Tkinter'],
    codeUrl: `${GH}/facture_data`
  },

  {
    id: 'websocket',
    group: 'other',
    tone: 'navy',
    fileName: 'src/protocol/websocket.py',
    fileIcon: 'mdi:access-point-network',
    title: 'WebSocket from Scratch',
    status: 'completed',
    statusLabel: 'Completed',
    summary: 'The WebSocket protocol implemented on raw Python sockets, with tests.',
    tags: ['Python', 'Sockets', 'unittest'],
    codeUrl: `${GH}/web-socket-from-scratch`
  },


  /* ---------------- RESEARCH & LEARNING ---------------- */

  {
    id: 'llm-scratch',
    group: 'learning',
    tone: 'purple',
    fileName: 'lab28_mini_gpt.py',
    fileIcon: 'mdi:brain',
    title: 'LLM From Scratch',
    status: 'learning',
    statusLabel: 'Learning',
    summary: 'A GPT-style Transformer built step by step in PyTorch.',
    tags: ['PyTorch', 'Transformers'],
    codeUrl: `${GH}/LLm-from-scratch`
  },

  {
    id: 'blockchain-lab',
    group: 'learning',
    tone: 'sky',
    fileName: 'bitcoin_core.md',
    fileIcon: 'mdi:link-variant',
    title: 'Blockchain Laboratory',
    status: 'learning',
    statusLabel: 'Ongoing',
    summary: 'Cryptography, proof-of-work and Bitcoin regtest labs, moving on to Ethereum.',
    tags: ['Bitcoin Core', 'Ethereum'],
    codeUrl: `${GH}/blolkchain_labortoriy`
  },

  {
    id: 'agent-lab',
    group: 'learning',
    tone: 'blue',
    fileName: 'task_19_supervisor.py',
    fileIcon: 'mdi:robot-outline',
    title: 'AI Agents Lab',
    status: 'learning',
    statusLabel: 'Learning',
    summary: 'LangGraph agents: tools, memory, supervisors, reflection.',
    tags: ['LangGraph', 'LangChain'],
    codeUrl: `${GH}/agent_lab`
  },

  {
    id: 'pytorch-notebook',
    group: 'learning',
    tone: 'navy',
    fileName: 'pytorch.ipynb',
    fileIcon: 'simple-icons:pytorch',
    title: 'PyTorch Notebook',
    status: 'learning',
    statusLabel: 'Learning',
    summary: 'PyTorch fundamentals, from autograd to Transformers.',
    tags: ['PyTorch', 'Jupyter'],
    codeUrl: `${GH}/PyTorch-Learning-Notebook`
  }

];
