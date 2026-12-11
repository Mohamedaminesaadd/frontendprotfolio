import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Glyph, GlyphName } from '../../shared/glyph/glyph';
import { RevealDirective } from '../../shared/reveal.directive';

interface Milestone {
  icon: GlyphName;
  tone: string;
  /** Shown as printed on the source — never a guessed date. */
  when: string;
  title: string;
  place?: string;
  text: string;
  link?: { label: string; route?: string; url?: string };
}

interface Certificate {
  title: string;
  /** Issuing institution — only when stated on the certificate. */
  issuer?: string;
  platform: string;
  icon: string;
  tone: string;
  /** Official verification page — only when the certificate gives one. */
  verifyUrl?: string;
  /** Credential ID printed on the certificate (shown when there is no URL). */
  credentialId?: string;
  date?: string;
}

/*
 * Journey — from the CV (education), the HPIS internship report
 * (academic year 2025–2026) and the project repositories (commit dates,
 * Nov–Dec 2026). Certificates are taken from the original documents:
 * Coursera ones link to their verification page; the Scrum certificate
 * gives no URL, so its printed ID is shown instead.
 */
@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, Glyph, RevealDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {

  readonly experience: Milestone[] = [
    {
      icon: 'shield',
      tone: 'blue',
      when: 'Nov – Dec 2026',
      title: 'Security engineering projects',
      place: 'EVA-Guard · FogShield · AISec',
      text: 'Attack detection on Ethereum nodes, collaborative monitoring of fog nodes and AI-assisted API security testing — each with a recorded demo.',
      link: { label: 'See the projects', route: '/projects' }
    },
    {
      icon: 'network',
      tone: 'purple',
      when: '2025 – 2026',
      title: 'Internship project — HPIS',
      place: 'Human Performance Intelligence System',
      text: 'ESP32 wearable and distributed AI backend for athlete stress detection: live ECG over WebSocket, Kafka · RabbitMQ · Cassandra · Redis, XGBoost served by FastAPI.',
      link: { label: 'View on GitHub', url: 'https://github.com/Mohamedaminesaadd/HIPS' }
    }
  ];

  readonly education: Milestone[] = [
    {
      icon: 'graduation',
      tone: 'sky',
      when: 'Expected 2027',
      title: 'Engineering degree, Computer Engineering',
      place: 'ENIS — National Engineering School of Sfax',
      text: 'Computer networks, distributed systems, computer security, artificial intelligence, machine learning and software engineering.'
    },
    {
      icon: 'layers',
      tone: 'navy',
      when: '2 years',
      title: 'Preparatory classes',
      place: 'Mathematics & Physics',
      text: 'Two years of intensive preparatory studies before the engineering cycle.'
    }
  ];

  readonly certificates: Certificate[] = [
    {
      title: 'Prompt Engineering for ChatGPT',
      issuer: 'Vanderbilt University',
      platform: 'Coursera',
      icon: 'mdi:robot-outline',
      tone: 'purple',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/O7KXUQDI1C26'
    },
    {
      title: 'Product Design and UX/UI Fundamentals',
      issuer: 'Xbox',
      platform: 'Coursera',
      icon: 'mdi:palette-outline',
      tone: 'sky',
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/N6SO50QPA03S'
    },
    {
      title: 'Angular 11+ & Material UI: Build Responsive Web Apps',
      platform: 'Coursera',
      icon: 'mdi:angular',
      tone: 'blue',
      verifyUrl: 'https://coursera.org/share/95db7c5b76dcf6a2dfe3306ac6fa9057'
    },
    {
      title: 'Scrum Fundamentals Certified (SFC™)',
      issuer: 'SCRUMstudy',
      platform: 'VMEdu, Inc.',
      icon: 'mdi:account-group-outline',
      tone: 'green',
      credentialId: '1145972',
      date: 'Feb 2026'
    }
  ];

}
