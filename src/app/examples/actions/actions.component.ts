import { Component, signal, WritableSignal, ChangeDetectionStrategy } from '@angular/core';
import { UpWindowAngularModule } from '../../../../projects/up-window-angular/src/public-api';
import { NucleusBox } from 'nucleus-angular';

@Component({
    selector: 'examples-actions',
    imports: [UpWindowAngularModule, NucleusBox],
    templateUrl: './actions.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './actions.component.scss'
})
export class ActionsComponent {
  isWindowOpenFooter: WritableSignal<boolean> = signal(false);
  isWindowOpenHidden: WritableSignal<boolean> = signal(false);

  openWindowExample(type: string) {
    this.isWindowOpenFooter.set(false);
    this.isWindowOpenHidden.set(false);

    switch (type) {
      case 'footer':
        this.isWindowOpenFooter.set(true);
        break;
      case 'hidden':
        this.isWindowOpenHidden.set(true);
        break;
    }
  }
}
