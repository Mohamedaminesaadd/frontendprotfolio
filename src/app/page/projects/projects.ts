import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild } from '@angular/core';

import { ProjectCart } from '../../shared/project-cart/project-cart';
import { DemoDialog } from '../../shared/demo-dialog/demo-dialog';
import { RevealDirective } from '../../shared/reveal.directive';
import { PROJECTS, Project, ProjectGroup } from './projects.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCart, DemoDialog, RevealDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {

  readonly flagship = this.byGroup('flagship');
  readonly featured = this.byGroup('featured');
  /** Featured projects with a recorded demo get the media cards. */
  readonly withDemo = this.featured.filter((project) => project.video);
  readonly withoutDemo = this.featured.filter((project) => !project.video);
  readonly other = this.byGroup('other');
  readonly learning = this.byGroup('learning');

  @ViewChild(DemoDialog) private player?: DemoDialog;

  openDemo(project: Project): void {
    if (project.video) {
      this.player?.open(project.title, project.video);
    }
  }

  private byGroup(group: ProjectGroup): Project[] {
    return PROJECTS.filter((project) => project.group === group);
  }

}
