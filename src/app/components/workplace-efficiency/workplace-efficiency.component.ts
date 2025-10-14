import { Component, OnInit, OnDestroy, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollAnimateDirective } from '../../directive/directives/scroll-animate.directive';

interface Particle {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

@Component({
  selector: 'app-workplace-efficiency',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './workplace-efficiency.component.html',
  styleUrl: './workplace-efficiency.component.scss'
})
export class WorkplaceEfficiencyComponent implements OnInit, OnDestroy {
  particles: Particle[] = [];
  private scrollY: number = 0;

  clientNames = ['Abinbev', 'Continental', 'Densu', 'genMills', 'JCpenney', 'Glencore', 'Heneken', 'Nissan', 'pwc', 'Richmont', 'Toshiba'];

  insightsData = [
    {
      id: 1,
      headerIcon: 'assets/wis_insights/data_driven.svg',
      title: 'Data-Driven Insights',
      titleIcon: 'assets/wis_insights/graph.svg',
      description: 'Get comprehensive analytics on your workplace efficiency with actionable metrics.'
    },
    {
      id: 2,
      headerIcon: 'assets/wis_insights/team_optimize.svg',
      title: 'Team Optimization',
      titleIcon: 'assets/wis_insights/group.svg',
      description: 'Understand how your workspace affects productivity and employee satisfaction.'
    },
    {
      id: 3,
      headerIcon: 'assets/wis_insights/best_practices.svg',
      title: 'Best Practices',
      titleIcon: 'assets/wis_insights/shield.svg',
      description: 'Receive recommendations based on industry standards and proven methodologies.'
    }
  ]

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.generateParticles();
  }

  ngOnInit() {
    // Initialize scroll-based 3D effects only on desktop (browser only)
    if (isPlatformBrowser(this.platformId) && window.innerWidth >= 768) {
      this.initScrollEffects();
    }
  }

  ngOnDestroy() {
    // Clean up scroll listeners (browser only)
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.handleScroll.bind(this));
    }
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    if (isPlatformBrowser(this.platformId) && window.innerWidth >= 768) {
      this.handleScroll();
    }
  }

  private initScrollEffects() {
    this.handleScroll(); // Initial call
  }

  private handleScroll() {
    if (!isPlatformBrowser(this.platformId)) return;
    
    this.scrollY = window.pageYOffset;
    const scrollPercent = Math.min(this.scrollY / (document.body.scrollHeight - window.innerHeight), 1);
    
    // Apply parallax effects to 3D background elements
    this.apply3DParallaxEffects(scrollPercent);
  }

  private apply3DParallaxEffects(scrollPercent: number) {
    if (!isPlatformBrowser(this.platformId)) return;
    
    const backgroundElements = document.querySelector('.background-3d-elements') as HTMLElement;
    if (!backgroundElements) return;

    // Parallax movement for the entire background
    backgroundElements.style.transform = `translateY(${scrollPercent * -50}px)`;

    // Individual shape movements based on scroll
    const shapes = backgroundElements.querySelectorAll('[class*="shape-"]');
    shapes.forEach((shape: Element, index: number) => {
      const htmlShape = shape as HTMLElement;
      const speed = 0.5 + (index * 0.1); // Different speeds for each shape
      const rotation = scrollPercent * 360 * speed;
      const translateY = scrollPercent * -100 * speed;
      
      htmlShape.style.transform = `translateY(${translateY}px) rotate(${rotation}deg)`;
    });

    // Particle system scroll response
    const particles = backgroundElements.querySelectorAll('.particle');
    particles.forEach((particle: Element, index: number) => {
      const htmlParticle = particle as HTMLElement;
      const speed = 0.3 + (index % 5) * 0.1;
      const translateY = scrollPercent * -30 * speed;
      
      htmlParticle.style.transform = `translateY(${translateY}px)`;
    });

    // Grid lines scroll response
    const gridLines = backgroundElements.querySelector('.grid-lines') as HTMLElement;
    if (gridLines) {
      const gridTransform = scrollPercent * -20;
      gridLines.style.transform = `translateY(${gridTransform}px) scale(${1 + scrollPercent * 0.1})`;
    }

    // Data visualization scroll response
    const dataViz = backgroundElements.querySelector('.data-viz-bg') as HTMLElement;
    if (dataViz) {
      const dataTransform = scrollPercent * -40;
      dataViz.style.transform = `translateY(${dataTransform}px) rotateZ(${scrollPercent * 5}deg)`;
    }
  }

  private generateParticles() {
    // Generate 25 particles with random positions and timing
    for (let i = 0; i < 25; i++) {
      this.particles.push({
        id: i,
        x: Math.random() * 100, // 0-100%
        y: Math.random() * 100, // 0-100%
        delay: Math.random() * 10, // 0-10s delay
        duration: 15 + Math.random() * 20 // 15-35s duration
      });
    }
  }

  openEfficiencyAssessment() {
    this.router.navigate(['/assessment']);
  }
} 