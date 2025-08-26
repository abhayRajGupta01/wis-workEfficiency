import { Directive, ElementRef, Renderer2, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appScrollAnimate]',
  standalone: true
})
export class ScrollAnimateDirective implements AfterViewInit {

  constructor(private el: ElementRef, private renderer: Renderer2) {
    // Initial hidden state
    this.renderer.addClass(this.el.nativeElement, 'scroll-animate');
  }

  ngAfterViewInit(): void {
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
