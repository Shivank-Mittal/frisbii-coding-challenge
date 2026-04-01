import { Component, input } from '@angular/core';
import { Avatar } from '../../../shared/avatar/avatar';
import { TitleCasePipe } from '@angular/common';

@Component({
  selector: 'frisbii-customer-header',
  imports: [Avatar, TitleCasePipe],
  templateUrl: './customer-header.html',
  styleUrl: './customer-header.scss',
})
export class CustomerHeader {
  first_name = input.required<string>();
  last_name = input.required<string>();
  handle = input.required<string>();

  subscription_count = input<number>(0);
}
