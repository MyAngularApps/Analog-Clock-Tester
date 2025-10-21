import { Component, NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { AnalogClock } from '@myangularapps/analog-clock';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AnalogClock],
  schemas: [NO_ERRORS_SCHEMA],
  template: `<lib-analog-clock [options]="{ size: 200 }"></lib-analog-clock>`,
})
export class App {

  protected readonly title = signal('testAnalog');
}
