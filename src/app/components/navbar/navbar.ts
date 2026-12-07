import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  readonly links = [
    { name: 'Conférences', url: '/conferences' },
    { name: 'Profil', url: '/profile' },
    { name: 'Amis', url: '/friends' },
    { name: 'Notifications', url: '/notifications' },
    { name: 'Communication', url: '/communication' },
    { name: 'Administration', url: '/admin' },
  ];
}
