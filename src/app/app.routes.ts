import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { Friendslist } from './components/friendslist/friendslist';
import { Notif } from './components/notif/notif';
import { Profile } from './components/profile/profile';
import { AdminPage } from './pages/admin-page';
import { CommunicationPage } from './pages/communication-page';
import { NotFoundPage } from './pages/not-found-page';
import { ConferencePage } from './pages/conference-page';
import { InscriptionConference } from './components/inscription-conference/inscription-conference';
import { ConfirmationPage } from './pages/confirmation-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'conferences' },
  { path: 'conferences', pathMatch: 'full', component: ConferenceList },
  {
    path: 'conferences/:id',
    component: ConferencePage,
    children: [{ path: 'inscription', component: InscriptionConference }],
  },
  { path: 'confirmation/:id', component: ConfirmationPage },
  { path: 'profile', component: Profile },
  { path: 'friends', component: Friendslist },
  { path: 'notifications', component: Notif },
  { path: 'communication', component: CommunicationPage },
  { path: 'admin', component: AdminPage },
  { path: '**', component: NotFoundPage },
];
