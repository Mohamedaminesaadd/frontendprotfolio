import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  computed,
  signal
} from '@angular/core';

import { SkillsCard, Skill } from '../../shared/skills-card/skills-card';
import { RevealDirective } from '../../shared/reveal.directive';


export interface SkillCategory {
  id: string;
  name: string;
  /** Label in the segmented control. */
  short: string;
  icon: string;
  tone: string;
  skills: Skill[];
  /** Projects on this page where these skills were applied. */
  usedIn: string[];
}


/*
 * Only technologies backed by the CV or by code in the public
 * repositories are listed here.
 */
@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SkillsCard, RevealDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {

  readonly categories: SkillCategory[] = [

    {
      id: 'languages',
      name: 'Programming Languages',
      short: 'Languages',
      tone: 'blue',
      icon: 'mdi:code-braces',
      skills: [
        { name: 'Python', icon: 'simple-icons:python' },
        { name: 'Rust', icon: 'simple-icons:rust' },
        { name: 'TypeScript', icon: 'simple-icons:typescript' },
        { name: 'JavaScript', icon: 'simple-icons:javascript' },
        { name: 'C++', icon: 'simple-icons:cplusplus' },
        { name: 'Java', icon: 'mdi:language-java' },
        { name: 'SQL', icon: 'mdi:database-outline' }
      ],
      usedIn: ['EVA-Guard (Rust)', 'FogShield · AISec (Python)', 'HPIS (C++ firmware)']
    },

    {
      id: 'ai',
      name: 'Artificial Intelligence & Machine Learning',
      short: 'AI & ML',
      tone: 'purple',
      icon: 'mdi:brain',
      skills: [
        { name: 'PyTorch', icon: 'simple-icons:pytorch' },
        { name: 'TensorFlow', icon: 'simple-icons:tensorflow' },
        { name: 'scikit-learn', icon: 'simple-icons:scikitlearn' },
        { name: 'XGBoost', icon: 'mdi:chart-tree' },
        { name: 'Transformers (GPT, Donut)', icon: 'simple-icons:huggingface' },
        { name: 'LangChain · LangGraph', icon: 'simple-icons:langchain' },
        { name: 'CrewAI · Ollama', icon: 'mdi:robot-outline' },
        { name: 'RAG · ChromaDB', icon: 'mdi:database-search-outline' },
        { name: 'OpenCV · MediaPipe', icon: 'simple-icons:opencv' },
        { name: 'Tesseract OCR', icon: 'mdi:text-recognition' }
      ],
      usedIn: ['EVA-Guard', 'AISec', 'HPIS', 'AI Fitness Coach', 'LLM From Scratch']
    },

    {
      id: 'security',
      name: 'Cybersecurity',
      short: 'Security',
      tone: 'navy',
      icon: 'mdi:shield-lock-outline',
      skills: [
        { name: 'Suricata · Zeek', icon: 'mdi:shield-search' },
        { name: 'OWASP ZAP · API testing', icon: 'mdi:bug-check-outline' },
        { name: 'WireGuard', icon: 'simple-icons:wireguard' },
        { name: 'Node & attack monitoring', icon: 'mdi:monitor-eye' },
        { name: 'Anomaly analysis', icon: 'mdi:chart-bell-curve' },
        { name: 'Ethereum · Geth · Prysm', icon: 'simple-icons:ethereum' },
        { name: 'Signatures & ECC', icon: 'mdi:key-chain-variant' },
        { name: 'JWT · bcrypt · rate limiting', icon: 'mdi:key-outline' }
      ],
      usedIn: ['FogShield', 'AISec', 'EVA-Guard', 'Photovoltaic Platform', 'Blockchain Laboratory']
    },

    {
      id: 'backend',
      name: 'Backend Development',
      short: 'Backend',
      tone: 'sky',
      icon: 'mdi:server-outline',
      skills: [
        { name: 'FastAPI', icon: 'simple-icons:fastapi' },
        { name: 'Node.js · Express', icon: 'simple-icons:nodedotjs' },
        { name: 'Flask', icon: 'simple-icons:flask' },
        { name: 'REST APIs', icon: 'mdi:api' },
        { name: 'WebSockets', icon: 'mdi:access-point-network' },
        { name: 'Kafka', icon: 'simple-icons:apachekafka' },
        { name: 'RabbitMQ', icon: 'simple-icons:rabbitmq' },
        { name: 'Redis', icon: 'simple-icons:redis' },
        { name: 'Cassandra', icon: 'simple-icons:apachecassandra' },
        { name: 'PostgreSQL', icon: 'simple-icons:postgresql' },
        { name: 'MongoDB', icon: 'simple-icons:mongodb' },
        { name: 'SQLite', icon: 'simple-icons:sqlite' }
      ],
      usedIn: ['HPIS', 'FogShield', 'AISec', 'Photovoltaic Platform', 'WebSocket from Scratch']
    },

    {
      id: 'frontend',
      name: 'Frontend Development',
      short: 'Frontend',
      tone: 'green',
      icon: 'mdi:monitor-dashboard',
      skills: [
        { name: 'Angular', icon: 'simple-icons:angular' },
        { name: 'TypeScript', icon: 'simple-icons:typescript' },
        { name: 'React', icon: 'simple-icons:react' },
        { name: 'Angular Material', icon: 'mdi:material-design' },
        { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
        { name: 'Chart.js', icon: 'simple-icons:chartdotjs' },
        { name: 'ECharts', icon: 'simple-icons:apacheecharts' }
      ],
      usedIn: ['EVA-Guard', 'FogShield', 'AISec', 'Photovoltaic Platform', 'This portfolio']
    },

    {
      id: 'devops',
      name: 'DevOps & Infrastructure',
      short: 'DevOps',
      tone: 'blue',
      icon: 'mdi:server-network',
      skills: [
        { name: 'Docker · Compose', icon: 'simple-icons:docker' },
        { name: 'Linux · SSH', icon: 'simple-icons:linux' },
        { name: 'systemd deployment', icon: 'mdi:cog-play-outline' },
        { name: 'Kurtosis', icon: 'mdi:cube-outline' },
        { name: 'Hadoop · HDFS', icon: 'simple-icons:apachehadoop' },
        { name: 'Git · GitHub', icon: 'simple-icons:github' },
        { name: 'Jupyter', icon: 'simple-icons:jupyter' },
        { name: 'LaTeX', icon: 'simple-icons:latex' }
      ],
      usedIn: ['HPIS', 'EVA-Guard', 'FogShield', 'AISec', 'Big Data Twitter Analysis']
    }

  ];

  /** Segmented control: 'all' or a category id. */
  readonly selected = signal('all');

  readonly segments = [{ id: 'all', short: 'All' }, ...this.categories];

  readonly selectedIndex = computed(() =>
    Math.max(0, this.segments.findIndex((segment) => segment.id === this.selected()))
  );

  select(id: string): void {
    this.selected.set(id);
  }

}
