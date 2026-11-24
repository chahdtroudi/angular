import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  readonly conference = input<Conference | null>(null);
  readonly registrationRequested = output<Conference>();

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  remainingPlaces(conference: Conference): number {
    return Math.max(0, conference.maxParticipants - conference.nbParticipants);
  }

  registrationClass(conference: Conference): string {
    const remaining = this.remainingPlaces(conference);
    if (remaining === 0) return 'btn-full';
    if (remaining < 10) return 'btn-low';
    return 'btn-available';
  }

  requestRegistration(conference: Conference): void {
    if (this.remainingPlaces(conference) > 0) {
      this.registrationRequested.emit(conference);
    }
  }
}
