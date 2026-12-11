import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Glyph, GlyphName } from '../../shared/glyph/glyph';
import { RevealDirective } from '../../shared/reveal.directive';

interface Item {
  icon: GlyphName;
  tone: string;
  title: string;
  detail: string;
}

/*
 * Every statement comes from the CV (EN + FR versions) or from the
 * verified projects on this page. Nothing is invented.
 */
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, Glyph, RevealDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  readonly coursework = [
    'Computer networks',
    'Distributed systems',
    'Computer security',
    'Artificial intelligence',
    'Machine learning',
    'Software engineering'
  ];

  readonly interests: Item[] = [
    { icon: 'shield', tone: 'blue', title: 'Threat detection', detail: 'Monitoring, anomaly analysis and suspicious-behaviour detection' },
    { icon: 'network', tone: 'sky', title: 'Distributed-systems security', detail: 'Securing nodes, peers and networks in distributed systems' },
    { icon: 'sparkle', tone: 'purple', title: 'AI for security', detail: 'LLM agents, RAG and machine learning applied to security' },
    { icon: 'layers', tone: 'navy', title: 'Blockchain', detail: 'Ethereum nodes (Geth, Prysm), signatures and cryptography' }
  ];

  readonly expertise: Item[] = [
    { icon: 'shield', tone: 'blue', title: 'Security monitoring & detection', detail: 'EVA-Guard · FogShield' },
    { icon: 'brain', tone: 'purple', title: 'AI agents & LLM applications', detail: 'AISec · AI Agents Lab · LLM From Scratch' },
    { icon: 'network', tone: 'sky', title: 'Distributed & real-time systems', detail: 'HPIS · FogShield · Big Data Twitter Analysis' },
    { icon: 'projects', tone: 'green', title: 'Full-stack engineering', detail: 'Photovoltaic platform · Angular, React, FastAPI, Node.js' }
  ];

  readonly facts = [
    { value: 'ENIS', label: 'Computer Engineering' },
    { value: '2027', label: 'Expected graduation' },
    { value: '4', label: 'Certifications' },
    { value: 'AR · FR · EN', label: 'Languages' }
  ];

}
