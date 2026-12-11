import { Component, CUSTOM_ELEMENTS_SCHEMA, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Glyph } from '../../shared/glyph/glyph';
import { RevealDirective } from '../../shared/reveal.directive';

interface Channel {
  label: string;
  value: string;
  url: string;
  icon: string;
  tone: string;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, Glyph, RevealDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly email = 'meadaminee2002@gmail.com';

  readonly channels: Channel[] = [
    { label: 'Email', value: this.email, url: 'mailto:' + this.email, icon: 'mdi:email', tone: 'blue' },
    { label: 'LinkedIn', value: 'linkedin.com/in/mohamed-amine-50956b296', url: 'https://www.linkedin.com/in/mohamed-amine-50956b296/', icon: 'mdi:linkedin', tone: 'sky' },
    { label: 'GitHub', value: 'github.com/Mohamedaminesaadd', url: 'https://github.com/Mohamedaminesaadd', icon: 'simple-icons:github', tone: 'navy' },
    { label: 'Hugging Face', value: 'huggingface.co/moahmedamine', url: 'https://huggingface.co/moahmedamine', icon: 'simple-icons:huggingface', tone: 'purple' }
  ];

  contact = {
    name: '',
    email: '',
    message: ''
  };


  /**
   * There is no mail backend: the form opens the visitor's own email
   * client with the message pre-filled (mailto).
   */
  sendMessage(): void {

    if (!this.isBrowser) {
      return;
    }

    const subject = `Portfolio contact — ${this.contact.name}`.trim();

    const body =
      `${this.contact.message}\n\n— ${this.contact.name}` +
      (this.contact.email ? ` (${this.contact.email})` : '');

    window.location.href =
      `mailto:${this.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

  }

}
