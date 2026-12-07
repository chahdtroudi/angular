import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink],
  template: `
    <section class="page-card" aria-labelledby="not-found-title">
      <h2 id="not-found-title">Page introuvable</h2>
      <p>L'adresse demandée ne correspond à aucune page.</p>
      <a routerLink="/conferences">Retour aux conférences</a>
    </section>
  `,
  styles: [`.page-card { padding: 24px; background: white; border-radius: 14px; box-shadow: 0 5px 18px rgb(0 0 0 / 8%); } h2 { color: #173b67; } a { color: #0f766e; }`],
})
export class NotFoundPage {}
