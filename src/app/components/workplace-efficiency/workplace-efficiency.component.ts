import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ScrollAnimateDirective } from '../../directive/directives/scroll-animate.directive';

@Component({
  selector: 'app-workplace-efficiency',
  standalone: true,
  imports: [CommonModule, ScrollAnimateDirective],
  templateUrl: './workplace-efficiency.component.html',
  styleUrl: './workplace-efficiency.component.scss'
})
export class WorkplaceEfficiencyComponent {
  email: string = '';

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

  constructor(private router: Router) {}

  openEfficiencyAssessment() {
    console.log('Opening efficiency assessment');
    this.router.navigate(['/assessment']);
  }
} 