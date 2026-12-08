import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConferenceStore } from '../services/conference-store';
import { ConferenceDetails } from '../components/conference-details/conference-details';

@Component({
  selector: 'app-conference-page',
  imports: [ConferenceDetails, RouterOutlet],
  template: `
    @if (conference; as selected) {
      <app-conference-details
        [conference]="selected"
      />
      <router-outlet />
    } @else {
      <section class="page-card"><h2>Conférence introuvable</h2><p>Aucune conférence ne correspond à cet identifiant.</p></section>
    }
  `,
  styles: [`.page-card { padding: 24px; background: white; border-radius: 14px; }`],
})
export class ConferencePage {
  readonly id = input.required<string>();

  constructor(private readonly conferenceStore: ConferenceStore) {}

  get conference() {
    return this.conferenceStore.find(Number(this.id()));
  }
}
