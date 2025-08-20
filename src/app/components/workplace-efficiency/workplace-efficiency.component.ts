import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-workplace-efficiency',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workplace-efficiency.component.html',
  styleUrl: './workplace-efficiency.component.scss'
})
export class WorkplaceEfficiencyComponent {
  email: string = '';

  clientNames = ['Abinbev', 'Continental', 'Densu', 'genMills', 'JCpenney']

  startAssessment() {
    console.log('Starting assessment with email:', this.email);
    // Add your assessment logic here
  }

  getScoreNow() {
    console.log('Getting score now');
    // Add your score logic here
  }
} 