import { KeyValuePipe, TitleCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'frisbii-customer-contact',
  imports: [KeyValuePipe, TitleCasePipe],
  templateUrl: './customer-contact.html',
  styleUrl: './customer-contact.scss',
})
export class CustomerContact {
  contactInfo = input.required<{
    email: string;
    company: string;
    address: string;
    city: string;
    country: string;
    created: string;
  }>();
}
