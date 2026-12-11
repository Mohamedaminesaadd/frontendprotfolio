import { Component, EventEmitter, Input, Output, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { Project } from '../../page/projects/projects.data';
import { Glyph } from '../glyph/glyph';

/**
 * Project card, in the language of App Store cards.
 *
 *  - wide:    flagship — copy + pipeline left, demo poster right,
 *             detail tiles underneath (EVA-Guard)
 *  - large:   featured — demo poster on top when there is a video
 *  - compact: secondary / learning projects
 *
 * The poster is a button: it asks the page to open the demo player
 * (`play`), so the page decides how videos are shown.
 */
@Component({
  selector: 'app-project-cart',
  standalone: true,
  imports: [NgTemplateOutlet, Glyph],
  templateUrl: './project-cart.html',
  styleUrl: './project-cart.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProjectCart {
  @Input({ required: true }) project!: Project;
  @Input() variant: 'wide' | 'large' | 'compact' = 'large';
  @Output() readonly play = new EventEmitter<void>();
}
