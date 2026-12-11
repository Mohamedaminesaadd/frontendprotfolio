import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Minimal Apple-style footer: hairline, small link columns, copyright. */
@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SiteFooter {

  readonly year = new Date().getFullYear();

  readonly sections = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Experience', path: '/experience' },
    { label: 'Skills', path: '/skills' },
    { label: 'Contact', path: '/contact' }
  ];

  readonly projects = [
    { label: 'EVA-Guard', url: 'https://github.com/Mohamedaminesaadd/EVA-Guard_Project/tree/kurtosis_dev' },
    { label: 'FogShield', url: 'https://github.com/Mohamedaminesaadd/Fog_cybersecurity_system' },
    { label: 'AISec', url: 'https://github.com/Mohamedaminesaadd/test_qualite_project' },
    { label: 'HPIS', url: 'https://github.com/Mohamedaminesaadd/HIPS' },
    { label: 'Photovoltaic Platform', url: 'https://github.com/Mohamedaminesaadd/platefome-de-gestion-de-travaill-dans-les-project-photopholtiaque' },
    { label: 'AI Fitness Coach', url: 'https://github.com/Mohamedaminesaadd/AI-Fitness-Coach-Setup-Dependencies' }
  ];

  readonly links = [
    { label: 'GitHub', url: 'https://github.com/Mohamedaminesaadd' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mohamed-amine-50956b296/' },
    { label: 'Hugging Face', url: 'https://huggingface.co/moahmedamine' },
    { label: 'Email', url: 'mailto:meadaminee2002@gmail.com' }
  ];

}
