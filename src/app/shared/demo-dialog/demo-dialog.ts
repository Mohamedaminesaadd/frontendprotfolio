import { Component, ElementRef, ViewChild, signal } from '@angular/core';

import { Glyph } from '../glyph/glyph';
import { ProjectVideo } from '../../page/projects/projects.data';

interface Demo {
  project: string;
  video: ProjectVideo;
}

/**
 * Demo player as a native modal <dialog> (focus trap, Esc to close and
 * top-layer for free). The video element only exists while the sheet is
 * open, so closing stops playback and frees the download.
 */
@Component({
  selector: 'app-demo-dialog',
  standalone: true,
  imports: [Glyph],
  templateUrl: './demo-dialog.html',
  styleUrl: './demo-dialog.css'
})
export class DemoDialog {

  @ViewChild('dialog', { static: true }) private dialog!: ElementRef<HTMLDialogElement>;

  readonly demo = signal<Demo | null>(null);

  open(project: string, video: ProjectVideo): void {
    this.demo.set({ project, video });
    const dialog = this.dialog.nativeElement;
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  close(): void {
    this.dialog.nativeElement.close();
  }

  /** Native close (button, Esc): drop the video. */
  onClosed(): void {
    this.demo.set(null);
  }

  /** A click on the backdrop lands on the <dialog> itself. */
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog.nativeElement) {
      this.close();
    }
  }

}
