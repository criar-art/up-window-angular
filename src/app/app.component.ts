import { Component, ChangeDetectionStrategy } from '@angular/core';
import type { NucleusPackageManager } from 'nucleus-angular';
import { AnimationComponent } from './examples/animation/animation.component';
import { ModeComponent } from './examples/mode/mode.component';
import { ActionsComponent } from './examples/actions/actions.component';
import { NucleusAngularApp } from 'nucleus-angular';

import pkg from '../../package.json';
import pkgNPM from '../../projects/up-window-angular/package.json';
import { ExampleComponent } from './app.example';

@Component({
    selector: 'app-root',
    imports: [
        AnimationComponent,
        ActionsComponent,
        ModeComponent,
        NucleusAngularApp,
    ],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './app.component.html'
})
export class AppComponent {
  public appVersion;
  public angularVersion;
  public configNucleus: {
    name: string;
    packageManagers: NucleusPackageManager[];
    github: string;
    npm: string;
    appVersion: string;
    angularVersion: string;
    stepsInstall: Array<{ name: string; language: string; content: string }>;
  };

  constructor() {
    this.appVersion = pkgNPM.version;
    this.angularVersion = pkg.dependencies?.['@angular/core'].replace('^', '');
    this.configNucleus = {
      name: 'up-window-angular',
      packageManagers: ['pnpm', 'yarn', 'bun'],
      github: 'https://github.com/criar-art/up-window-angular',
      npm: 'https://www.npmjs.com/package/up-window-angular',
      appVersion: this.appVersion,
      angularVersion: this.angularVersion,
      stepsInstall: [
        {
          name: 'Install',
          language: 'bash',
          content: 'npm install up-window-angular',
        },
        {
          name: 'Usage',
          language: 'typescript',
          content: ExampleComponent,
        },
      ],
    };
  }
}
