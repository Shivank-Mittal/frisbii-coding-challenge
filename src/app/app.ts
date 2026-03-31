import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './layout/nav-bar/nav-bar';
import { NavBarItem } from './core/models/types/nav_item';

@Component({
  selector: 'frisbii-root',
  imports: [RouterOutlet, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('frisbii-subscription-client');
  protected readonly navItems: NavBarItem[] = [
    { name: 'home', route: '/home' },
    { name: 'customers', route: '/customers' },
  ];
}
