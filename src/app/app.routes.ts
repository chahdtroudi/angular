import { Routes } from '@angular/router';
import { ConferenceList } from './components/conference-list/conference-list';
import { Friendslist } from './components/friendslist/friendslist';
import { Notif } from './components/notif/notif';
import { Profile } from './components/profile/profile';
import { AdminPage } from './pages/admin-page';
import { CommunicationPage } from './pages/communication-page';
import { NotFoundPage } from './pages/not-found-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'conferences' },
  { path: 'conferences', component: ConferenceList },
  { path: 'profile', component: Profile },
  { path: 'friends', component: Friendslist },
  { path: 'notifications', component: Notif },
  { path: 'communication', component: CommunicationPage },
  { path: 'admin', component: AdminPage },
  { path: '**', component: NotFoundPage },
];
