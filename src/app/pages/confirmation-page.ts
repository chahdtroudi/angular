import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-confirmation-page',
  imports: [RouterLink],
  template: `
    <section class="page-card" aria-labelledby="confirmation-title">
      <h2 id="confirmation-title">Inscription confirmée</h2>
      <p>Votre inscription à la conférence n°{{ id() }} a bien été prise en compte.</p>
      <a routerLink="/conferences">Retour à la liste des conférences</a>
    </section>
  `,
  styles: [`.page-card { padding: 24px; background: white; border-left: 5px solid #15803d; border-radius: 14px; box-shadow: 0 5px 18px rgb(0 0 0 / 8%); } h2 { color: #173b67; } a { color: #0f766e; }`],
})
export class ConfirmationPage {
  readonly id = input.required<string>();
}
