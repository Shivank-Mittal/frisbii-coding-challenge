import { Component, input } from '@angular/core';

@Component({
  selector: 'frisbii-error-box',
  imports: [],
  templateUrl: './error-box.html',
  styleUrl: './error-box.scss',
})
export class ErrorBox {
  errorMessage = input<string>('An error occurred');
}
