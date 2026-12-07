import { Component, signal } from '@angular/core';
import { MessageChild } from './message-child';

@Component({
  selector: 'app-communication-page',
  imports: [MessageChild],
  template: `
    <section class="page-card" aria-labelledby="communication-title">
      <h2 id="communication-title">Communication parent-enfant</h2>
      <p>Le parent envoie un message au composant enfant, qui peut lui répondre.</p>
      <app-message-child [message]="messageForChild" (replied)="receiveReply($event)" />
      <p aria-live="polite">Réponse reçue par le parent : <strong>{{ reply() || 'Cliquez sur le bouton de l’enfant.' }}</strong></p>
    </section>
  `,
  styles: [`.page-card { padding: 24px; background: white; border-radius: 14px; box-shadow: 0 5px 18px rgb(0 0 0 / 8%); } h2 { color: #173b67; }`],
})
export class CommunicationPage {
  readonly messageForChild = 'Bonjour depuis le composant parent !';
  readonly reply = signal('');

  receiveReply(message: string): void {
    this.reply.set(message);
  }
}
