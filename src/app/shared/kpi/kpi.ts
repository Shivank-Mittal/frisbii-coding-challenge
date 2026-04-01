import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { kpi } from '../../core/models/types/kpi';

@Component({
  selector: 'frisbii-kpi',
  imports: [CurrencyPipe],
  templateUrl: './kpi.html',
  styleUrl: './kpi.scss',
})
export class Kpi {
  kpi = input.required<kpi>();
}
