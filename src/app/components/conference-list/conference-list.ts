import { Component, Pipe, PipeTransform } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceDetails } from '../conference-details/conference-details';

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
  imports: [ConferenceDatePipe, ConferenceDetails, ConferenceUppercasePipe, FormsModule],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  searchTerm = '';

  conferences: Conference[] = [
    {
      id: 1,
      title: 'Angular 21 Conference',
      description: 'Les nouveaut\u00e9s d\u2019Angular 21 : signals, zoneless et contr\u00f4le de flux natif.',
      date: new Date(2027, 10, 15),
      place: 'Tunis',
      maxParticipants: 100,
      nbParticipants: 75,
    },
    {
      id: 2,
      title: 'Signals Workshop',
      description: 'Atelier pratique sur la gestion d\u2019\u00e9tat r\u00e9active avec les signals.',
      date: new Date(2027, 10, 30),
      place: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Web Conference',
      description: 'Panorama des technologies web modernes.',
      date: new Date(2027, 10, 20),
      place: 'Sousse',
      maxParticipants: 50,
      nbParticipants: 50,
    },
    {
      id: 4,
      title: 'TypeScript Day',
      description: '\u00c9dition 2025, d\u00e9j\u00e0 termin\u00e9e.',
      date: new Date(2025, 4, 10),
      place: 'Monastir',
      maxParticipants: 80,
      nbParticipants: 80,
    },
  ];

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

  register(conference: Conference): void {
    if (this.getRemainingPlaces(conference) > 0) {
      conference.nbParticipants += 1;
    }
  }
}
