import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  readonly conference = input<Conference | null>(null);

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

}
