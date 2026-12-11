import { Component } from '@angular/core';

/**
 * Fixed backdrop behind every page: the canvas color plus three large,
 * very soft color fields that drift slowly (like a macOS wallpaper seen
 * through glass). Pure CSS — no canvas, no JS; frozen with reduced motion.
 * Where scroll-driven animations exist, the layer also moves a little
 * slower than the page (subtle parallax).
 */
@Component({
  selector: 'app-ambient-background',
  standalone: true,
  template: `
    <div class="layer" aria-hidden="true">
      <span class="orb orb-1"></span>
      <span class="orb orb-2"></span>
      <span class="orb orb-3"></span>
    </div>
  `,
  styleUrl: './ambient-background.css'
})
export class AmbientBackground {}
