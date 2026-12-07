import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-message-child',
  template: `
    <div class="child-message">
      <p>Message reçu du parent : <strong>{{ message() }}</strong></p>
      <button type="button" (click)="replied.emit('Bonjour parent, message bien reçu !')">Répondre au parent</button>
    </div>
  `,
  styles: [`.child-message { padding: 12px; background: #eaf2fb; border-radius: 8px; } .child-message p { margin-top: 0; } button { padding: 10px 16px; border: 0; border-radius: 8px; background: #173b67; color: white; cursor: pointer; }`],
})
export class MessageChild {
  readonly message = input('');
  readonly replied = output<string>();
}
