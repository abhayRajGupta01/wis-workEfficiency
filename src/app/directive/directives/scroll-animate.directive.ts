import { Directive, ElementRef, Renderer2, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appScrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements AfterViewInit {

  constructor(
    private el: ElementRef, 
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Initial hidden state
    this.renderer.addClass(this.el.nativeElement, 'scroll-animate');
  }

  ngAfterViewInit(): void {
    // Only use IntersectionObserver in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      // In SSR, just add the visible class immediately
      this.renderer.addClass(this.el.nativeElement, 'visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.renderer.addClass(this.el.nativeElement, 'visible');
            obs.unobserve(this.el.nativeElement); // only animate once
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    observer.observe(this.el.nativeElement);
  }
}
