import { Directive, ElementRef, inject, input, OnDestroy, OnInit, output } from '@angular/core';

@Directive({
  selector: '[frisbiiInfiniteScrollDirective]',
})
export class InfiniteScrollDirective implements OnInit, OnDestroy {
  disabled = input(false);
  margin = input('', { transform: (value: string) => this.parseRootMargin(value) });
  scrolledToEnd = output<void>();

  private readonly element = inject(ElementRef<HTMLElement>);
  private observer!: IntersectionObserver;
  private scrollInitiator!: HTMLElement;
  private threshold = 0;

  constructor() {}

  ngOnInit() {
    this.scrollInitiator = document.createElement('div');
    this.element.nativeElement.appendChild(this.scrollInitiator);

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.disabled()) {
          this.scrolledToEnd.emit();
        }
      },
      {
        threshold: this.threshold,
        rootMargin: this.margin(),
      },
    );

    this.observer.observe(this.scrollInitiator);
  }

  ngOnDestroy(): void {
    this.observer.disconnect();
    this.scrollInitiator.remove();
  }

  private parseRootMargin(value: string): string {
    if (typeof value !== 'number') {
      value = '200';
    }
    return `${value}px`;
  }
}
