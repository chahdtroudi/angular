import { Component, input } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ConferenceStore } from '../../services/conference-store';

@Component({
  selector: 'app-inscription-conference',
  imports: [ReactiveFormsModule],
  template: `
    <section class="page-card" aria-labelledby="registration-title">
      @if (conference; as selected) {
        <h2 id="registration-title">Inscription à la conférence</h2>
        <p>Identifiant de la conférence : <strong>{{ id() }}</strong></p>
        <p>{{ selected.title }} — {{ selected.place }}</p>
        <p>Places restantes : {{ selected.maxParticipants - selected.nbParticipants }}</p>
        <form [formGroup]="registrationForm" (ngSubmit)="confirmRegistration()">
          <label for="first-name">Nom</label>
          <input id="first-name" type="text" formControlName="firstName" />
          @if (registrationForm.controls.firstName.touched && registrationForm.controls.firstName.hasError('required')) {
            <small class="error">Le nom est obligatoire.</small>
          } @else if (registrationForm.controls.firstName.touched && registrationForm.controls.firstName.hasError('minlength')) {
            <small class="error">Le nom doit contenir au moins 2 caractères.</small>
          }

          <label for="last-name">Prénom</label>
          <input id="last-name" type="text" formControlName="lastName" />
          @if (registrationForm.controls.lastName.touched && registrationForm.controls.lastName.hasError('required')) {
            <small class="error">Le prénom est obligatoire.</small>
          } @else if (registrationForm.controls.lastName.touched && registrationForm.controls.lastName.hasError('minlength')) {
            <small class="error">Le prénom doit contenir au moins 2 caractères.</small>
          }

          <label for="email">Email</label>
          <input id="email" type="email" formControlName="email" />
          @if (registrationForm.controls.email.touched && registrationForm.controls.email.hasError('required')) {
            <small class="error">L’adresse email est obligatoire.</small>
          } @else if (registrationForm.controls.email.touched && registrationForm.controls.email.hasError('email')) {
            <small class="error">Saisissez une adresse email valide.</small>
          }

          <button type="submit" [disabled]="registrationForm.invalid || selected.nbParticipants >= selected.maxParticipants">
            Confirmer mon inscription
          </button>
        </form>
      } @else {
        <h2 id="registration-title">Conférence introuvable</h2>
        <p>L’identifiant {{ id() }} ne correspond à aucune conférence.</p>
      }
    </section>
  `,
  styles: [`.page-card { margin-top: 20px; padding: 24px; background: white; border-left: 5px solid #0f766e; border-radius: 14px; box-shadow: 0 5px 18px rgb(0 0 0 / 8%); } h2 { color: #173b67; } form { display: grid; gap: 8px; max-width: 480px; margin-top: 20px; } input { padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; margin-bottom: 8px; } .error { color: #b91c1c; margin: -6px 0 8px; } button { justify-self: start; padding: 12px 18px; border: 0; border-radius: 8px; color: white; background: #1769aa; cursor: pointer; } button:disabled { background: #64748b; cursor: not-allowed; }`],
})
export class InscriptionConference {
  readonly id = input.required<string>();
  readonly registrationForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  constructor(
    private readonly conferenceStore: ConferenceStore,
    private readonly router: Router,
  ) {}

  get conference() {
    return this.conferenceStore.find(Number(this.id()));
  }

  confirmRegistration(): void {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    if (this.conferenceStore.register(Number(this.id()))) {
      void this.router.navigate(['/confirmation', this.id()]);
    }
  }
}
