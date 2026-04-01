import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kpi } from './kpi';

describe('Kpi', () => {
  let component: Kpi;
  let fixture: ComponentFixture<Kpi>;
  const kpiData = { title: 'Revenue', value: 10000, currency: 'USD' };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kpi],
    }).compileComponents();

    fixture = TestBed.createComponent(Kpi);
    fixture.componentRef.setInput('kpi', kpiData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
