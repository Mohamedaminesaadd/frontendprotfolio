import { Component, input } from '@angular/core';

export type GlyphName =
  | 'home' | 'about' | 'projects' | 'experience' | 'skills' | 'contact'
  | 'sparkle' | 'sun' | 'moon' | 'compose' | 'expand' | 'arrow-up'
  | 'play' | 'close' | 'download' | 'graduation' | 'target' | 'shield'
  | 'brain' | 'network' | 'layers' | 'check' | 'flag' | 'certificate';

/**
 * Small inline SVG icon set in the spirit of SF Symbols (rounded strokes,
 * 24px grid). Inline, so icons are in the server-rendered HTML and never
 * pop in late. Sized by font-size (1em), colored by currentColor.
 * Brand logos still come from iconify (simple-icons).
 */
@Component({
  selector: 'app-glyph',
  standalone: true,
  host: { 'aria-hidden': 'true' },
  styles: [`
    :host { display: inline-flex; width: 1em; height: 1em; flex: 0 0 auto; }
    svg { width: 100%; height: 100%; overflow: visible; }
  `],
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round" focusable="false">
      @switch (name()) {
        @case ('home') {
          <path d="M3.5 10.6 12 3.8l8.5 6.8V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-5.6H9.2v5.6H5A1.5 1.5 0 0 1 3.5 19z" />
        }
        @case ('about') {
          <circle cx="12" cy="8.2" r="3.7" />
          <path d="M4.6 20c.6-3.7 3.6-6 7.4-6s6.8 2.3 7.4 6" />
        }
        @case ('projects') {
          <rect x="3.6" y="3.6" width="7.2" height="7.2" rx="2" />
          <rect x="13.2" y="3.6" width="7.2" height="7.2" rx="2" />
          <rect x="3.6" y="13.2" width="7.2" height="7.2" rx="2" />
          <rect x="13.2" y="13.2" width="7.2" height="7.2" rx="2" />
        }
        @case ('experience') {
          <rect x="3.2" y="7.2" width="17.6" height="12.6" rx="2.4" />
          <path d="M8.6 7.2V5.6c0-1 .8-1.8 1.8-1.8h3.2c1 0 1.8.8 1.8 1.8v1.6M3.2 12.6h17.6" />
        }
        @case ('skills') {
          <rect x="6.4" y="6.4" width="11.2" height="11.2" rx="2.2" />
          <path d="M9.6 3.4v3M14.4 3.4v3M9.6 17.6v3M14.4 17.6v3M3.4 9.6h3M3.4 14.4h3M17.6 9.6h3M17.6 14.4h3" />
          <rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1" />
        }
        @case ('contact') {
          <rect x="3" y="5.2" width="18" height="13.6" rx="2.6" />
          <path d="m4 7 8 6 8-6" />
        }
        @case ('sparkle') {
          <path d="M11 3.5c.5 3.8 2.7 6 6.5 6.5-3.8.5-6 2.7-6.5 6.5-.5-3.8-2.7-6-6.5-6.5 3.8-.5 6-2.7 6.5-6.5Z" fill="currentColor" stroke-width="1.2" />
          <path d="M18.2 14.6c.2 1.6 1.1 2.5 2.7 2.7-1.6.2-2.5 1.1-2.7 2.7-.2-1.6-1.1-2.5-2.7-2.7 1.6-.2 2.5-1.1 2.7-2.7Z" fill="currentColor" stroke-width="1" />
        }
        @case ('sun') {
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.6v2M12 19.4v2M2.6 12h2M19.4 12h2M5.4 5.4l1.4 1.4M17.2 17.2l1.4 1.4M5.4 18.6l1.4-1.4M17.2 6.8l1.4-1.4" />
        }
        @case ('moon') {
          <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z" />
        }
        @case ('compose') {
          <path d="M12 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V12" />
          <path d="M17.6 3.6a1.9 1.9 0 0 1 2.8 2.8l-7.6 7.6-3.4.8.8-3.4z" />
        }
        @case ('expand') {
          <path d="M14.5 4h5.5v5.5M20 4l-6.2 6.2M9.5 20H4v-5.5M4 20l6.2-6.2" />
        }
        @case ('arrow-up') {
          <path d="M12 19V5.5M6 11.2l6-6 6 6" stroke-width="2.4" />
        }
        @case ('play') {
          <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.9l10.2-6.4c.6-.4.6-1.4 0-1.8L9.6 4.7C8.9 4.3 8 4.8 8 5.6Z" fill="currentColor" stroke="none" />
        }
        @case ('close') {
          <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" stroke-width="2.2" />
        }
        @case ('download') {
          <path d="M12 4v11M7.2 10.6 12 15.4l4.8-4.8M5 19.6h14" />
        }
        @case ('graduation') {
          <path d="M2.8 9.2 12 5l9.2 4.2L12 13.4z" />
          <path d="M6.6 11v4.6c1.4 1.5 3.3 2.2 5.4 2.2s4-.7 5.4-2.2V11M21.2 9.2v5" />
        }
        @case ('target') {
          <circle cx="12" cy="12" r="8.4" />
          <circle cx="12" cy="12" r="4.6" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        }
        @case ('shield') {
          <path d="M12 3.4 19 6v5.6c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6z" />
          <path d="m8.8 12.1 2.2 2.2 4.3-4.4" />
        }
        @case ('brain') {
          <path d="M9.2 4.4A2.8 2.8 0 0 0 6.4 7.2v.2A3 3 0 0 0 4.6 12a3 3 0 0 0 1.8 4.6v.2a2.8 2.8 0 0 0 5.6 0V7.2a2.8 2.8 0 0 0-2.8-2.8Z" />
          <path d="M14.8 4.4a2.8 2.8 0 0 1 2.8 2.8v.2a3 3 0 0 1 1.8 4.6 3 3 0 0 1-1.8 4.6v.2a2.8 2.8 0 0 1-5.6 0" />
        }
        @case ('network') {
          <circle cx="12" cy="5.4" r="2.2" />
          <circle cx="5.4" cy="18.2" r="2.2" />
          <circle cx="18.6" cy="18.2" r="2.2" />
          <path d="M10.9 7.3 6.5 16.3M13.1 7.3l4.4 9M7.6 18.2h8.8" />
        }
        @case ('layers') {
          <path d="m12 3.6 8.6 4.6L12 12.8 3.4 8.2z" />
          <path d="m3.4 12.2 8.6 4.6 8.6-4.6M3.4 16.2l8.6 4.6 8.6-4.6" />
        }
        @case ('check') {
          <path d="m5.2 12.4 4.4 4.4 9.2-9.6" stroke-width="2.2" />
        }
        @case ('flag') {
          <path d="M5 21V4.2M5 4.6c4.4-2 7.2 2 14 0v9c-6.8 2-9.6-2-14 0" />
        }
        @case ('certificate') {
          <rect x="3.4" y="4" width="17.2" height="12.4" rx="2" />
          <path d="M7.4 8.2h9.2M7.4 11.6h5" />
          <path d="m14.8 15.2-.8 5 2.4-1.4 2.4 1.4-.8-5" />
        }
      }
    </svg>
  `
})
export class Glyph {
  readonly name = input.required<GlyphName>();
}
