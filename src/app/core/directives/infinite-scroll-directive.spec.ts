import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { InfiniteScrollDirective } from './infinite-scroll-directive';

@Component({
  template: '<div frisbiiInfiniteScrollDirective></div>',
  imports: [InfiniteScrollDirective],
})
class TestHost {}

describe('InfiniteScrollDirective', () => {
  let fixture: ComponentFixture<TestHost>;

  beforeEach(async () => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );

    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
  });

  it('should create an instance', () => {
    const directiveEl = fixture.nativeElement.querySelector('[frisbiiInfiniteScrollDirective]');
    expect(directiveEl).toBeTruthy();
  });
});
