import { Component, inject } from '@angular/core';
import { ToastService } from '../../core/services/toast/toast-service';

@Component({
  selector: 'frisbii-toaster',
  imports: [],
  templateUrl: './toaster.html',
  styleUrl: './toaster.scss',
})
export class Toaster {
  protected readonly toastService = inject(ToastService);
}
