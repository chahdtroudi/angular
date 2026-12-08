import { Component, Pipe, PipeTransform } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceStore } from '../../services/conference-store';

@Pipe({ name: 'conferenceUppercase', standalone: true })
class ConferenceUppercasePipe implements PipeTransform {
  transform(value: string): string {
    return value.toLocaleUpperCase('fr-FR');
  }
}

@Pipe({ name: 'conferenceDate', standalone: true })
class ConferenceDatePipe implements PipeTransform {
  private readonly formatter = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full' });

  transform(value: Date): string {
    return this.formatter.format(value);
  }
}

@Component({
  selector: 'app-conference-list',
  imports: [ConferenceDatePipe, ConferenceDetails, ConferenceUppercasePipe, FormsModule, RouterLink],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTerm = '';
  readonly conferences: Conference[];

  constructor(private readonly conferenceStore: ConferenceStore) {
    this.conferences = conferenceStore.conferences;
  }

  selectedConferenceId: number | null = null;

  get filteredConferences(): Conference[] {
    const term = this.searchTerm.trim().toLocaleLowerCase();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return this.conferences.filter((conference) =>
      conference.date >= today && conference.title.toLocaleLowerCase().includes(term),
    );
  }

  get hasUpcomingConferences(): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return this.conferences.some((conference) => conference.date >= today);
  }

  get selectedConference(): Conference | null {
    return this.conferences.find(
      (conference) => conference.id === this.selectedConferenceId,
    ) ?? null;
  }

  getRemainingPlaces(conference: Conference): number {
    return Math.max(0, conference.maxParticipants - conference.nbParticipants);
  }

  getRegistrationClass(conference: Conference): string {
    const remaining = this.getRemainingPlaces(conference);
    if (remaining === 0) return 'btn-full';
    if (remaining < 10) return 'btn-low';
    return 'btn-available';
  }

  toggleDetails(conference: Conference): void {
    this.selectedConferenceId = this.selectedConferenceId === conference.id
      ? null
      : conference.id;
  }
}
