import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NavBarItem } from '../../core/models/types/nav_item';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'frisbii-nav-bar',
  imports: [TitleCasePipe, RouterLink, RouterLinkActive],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar {
  readonly navItems = input.required<NavBarItem[]>();
  readonly onItemSelected = output<NavBarItem>();
}
