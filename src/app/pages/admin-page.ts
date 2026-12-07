import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-page',
  template: `
    <section class="page-card" aria-labelledby="admin-title">
      <h2 id="admin-title">Administration</h2>
      <p>La page d'administration n'est pas encore disponible.</p>
    </section>
  `,
  styles: [`.page-card { padding: 24px; background: white; border-radius: 14px; box-shadow: 0 5px 18px rgb(0 0 0 / 8%); } h2 { color: #173b67; }`],
})
export class AdminPage {}
