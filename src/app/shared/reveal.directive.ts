import {
  Directive,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  OnDestroy
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/**
 * Scroll-triggered entrance: the element fades and rises into place the
 * first time it enters the viewport.
 *
 * Only elements that start BELOW the fold are hidden (class
 * `reveal-pending`), and only once the app runs in the browser, so the
 * server-rendered page is never blank and content stays visible without
 * JavaScript. Styles live in styles.css (.reveal / .reveal-pending).
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
  host: {
    class: 'reveal',
    '[style.--reveal-delay]': 'delay() + "ms"'
  }
})
export class RevealDirective implements OnDestroy {

  /** Stagger, in milliseconds. */
  readonly delay = input(0, { alias: 'appReveal', transform: (value: unknown) => Number(value) || 0 });

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      if (!this.isBrowser || !('IntersectionObserver' in window)) {
        return;
      }

      const el = this.element.nativeElement;

      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        return; // already visible: never hide it
      }

      el.classList.add('reveal-pending');

      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            el.classList.remove('reveal-pending');
            this.observer?.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );

      this.observer.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

}
