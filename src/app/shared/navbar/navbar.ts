import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  QueryList,
  ViewChildren,
  afterNextRender,
  inject,
  signal
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { ThemeService } from '../../core/theme.service';
import { Glyph } from '../glyph/glyph';

export type NavIcon = 'home' | 'about' | 'projects' | 'experience' | 'skills' | 'contact';

interface NavItem {
  id: NavIcon;
  path: string;
  label: string;
  /** Shorter label for the phone tab bar. */
  short: string;
}

/**
 * Floating Liquid Glass navigation.
 *
 *  - Desktop: one centered capsule (monogram · sections · Ask AI · theme);
 *    a glass pill slides under the section in view (scroll-spy).
 *  - Phones: a compact top bar (monogram · Ask AI · theme) and an iOS-style
 *    tab bar floating at the bottom.
 */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [Glyph],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly destroyRef = inject(DestroyRef);
  readonly router = inject(Router);
  readonly theme = inject(ThemeService);

  readonly items: NavItem[] = [
    { id: 'home', path: '/', label: 'Home', short: 'Home' },
    { id: 'about', path: '/about', label: 'About', short: 'About' },
    { id: 'projects', path: '/projects', label: 'Projects', short: 'Projects' },
    { id: 'experience', path: '/experience', label: 'Experience', short: 'Journey' },
    { id: 'skills', path: '/skills', label: 'Skills', short: 'Skills' },
    { id: 'contact', path: '/contact', label: 'Contact', short: 'Contact' }
  ];

  /** Index of the section in view (-1 on /chat). */
  readonly active = signal(0);

  /** Sliding pill under the active desktop link. */
  readonly indicator = signal<{ x: number; w: number } | null>(null);

  /** Bar gets more opaque once the page scrolls under it. */
  readonly scrolled = signal(false);

  @ViewChildren('desktopLink') private links!: QueryList<ElementRef<HTMLAnchorElement>>;

  constructor() {
    afterNextRender(() => {
      let frame = 0;

      const update = () => {
        frame = 0;
        this.scrolled.set(window.scrollY > 8);

        if (this.router.url.startsWith('/chat')) {
          this.setActive(-1);
          return;
        }

        const probe = window.innerHeight * 0.4;
        let current = 0;

        this.items.forEach((item, index) => {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= probe) {
            current = index;
          }
        });

        // Bottom of the page: the last section is reached.
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
          current = this.items.length - 1;
        }

        this.setActive(current);
      };

      const onScroll = () => {
        if (!frame) {
          frame = requestAnimationFrame(update);
        }
      };

      const onResize = () => this.placeIndicator();

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      const sub = this.router.events
        .pipe(filter((e) => e instanceof NavigationEnd))
        .subscribe(() => setTimeout(update, 50));

      update();
      // Web fonts change link widths: measure again once they are in.
      document.fonts?.ready.then(() => this.placeIndicator());

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        sub.unsubscribe();
        if (frame) {
          cancelAnimationFrame(frame);
        }
      });
    });
  }

  private setActive(index: number): void {
    if (index !== this.active()) {
      this.active.set(index);
    }
    this.placeIndicator();
  }

  private placeIndicator(): void {
    const link = this.links?.get(this.active())?.nativeElement;

    if (!link || !link.offsetWidth) {
      this.indicator.set(null);
      return;
    }

    this.indicator.set({ x: link.offsetLeft, w: link.offsetWidth });
  }

  navigateTo(sectionId: string, path: string): void {
    if (sectionId === 'chat') {
      void this.router.navigateByUrl(path);
      return;
    }

    void this.router.navigateByUrl(path).then(() => {
      if (!this.isBrowser) return;

      requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    });
  }

}
