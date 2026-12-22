export const ExampleComponent = `import { Component, signal } from '@angular/core';
import { UpWindowAngularModule } from 'up-window-angular';

@Component({
  selector: 'app-window-example',
  imports: [UpWindowAngularModule],
  template: \`
    <button type="button" (click)="isOpen.set(true)">
      Open window
    </button>

    <up-window-angular
      [isOpen]="isOpen"
      title="Window title"
      subtitle="This is the subtitle of the window."
    >
      Window content!
    </up-window-angular>
  \`,
})
export class WindowExampleComponent {
  isOpen = signal(false);
}`;
