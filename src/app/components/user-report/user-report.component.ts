import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';
import { EmailComponent } from '../email/email.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-report',
  imports: [EmailComponent],
  templateUrl: './user-report.component.html',
  styleUrl: './user-report.component.scss'
})
export class UserReportComponent implements OnInit {

  Object = Object; // Make Object available in template
  showEmailPopUp: boolean = true;
  isMobile: boolean = false;
  wesScore: number = 60;

  additionalDeskNeeded: number = 40;
  deskToEmployeeRatio: number = 50;
  additionalMeetingRoomsNeeded: number = 10;
  growthProjection: number = 20;

  wesSubScores = {
    1: {
      id: 1,
      icon: 'assets/wes-sub-score-1.svg',
      title: 'Space Utilization',
      score: 10
    },
    2: {
      id: 2,
      icon: 'assets/wes-sub-score-2.svg',
      title: 'Technology',
      score: 30
    },
    3: {
      id: 3,
      icon: 'assets/wes-sub-score-3.svg',
      title: 'Policy',
      score: 20
    },
    4: {
      id: 4,
      icon: 'assets/wes-sub-score-4.svg',
      title: 'Sustainability',
      score: 20
    }
  }

  personalizedRecommendations = {
    1: {
      id: 1,
      title: 'Implement Smart Analysis',
      description: 'Get real-time insights into space utilization and employee behavior',
      icon: 'assets/recommendation-1.svg',
      score: 100
    },
    2: {
      id: 2,
      title: 'Optimize Space Layout',
      description: 'Redesign your workplace based on actual usage patterns',
      icon: 'assets/recommendation-2.svg',
      score: 50
    },
    3: {
      id: 3,
      title: 'Automate Booking Systems',
      description: 'Streamline desk and meeting room reservations',
      icon: 'assets/recommendation-1.svg',
      score: 0
    },
    
  }

  constructor(private _dataService: DataService, private _router: Router) {
    this.isMobile = window.innerWidth < 768;
  }

  ngOnInit(): void {
    // Detect low-end devices and disable animations for better performance
    if (this.isLowEndDevice()) {
      document.documentElement.style.setProperty('--animation-duration', '0ms');
      document.documentElement.classList.add('reduced-motion');
    }

    const userData = this._dataService.getUserData();
    if (userData.email) {
      this.showEmailPopUp = false;
    }

    this._dataService.disableEmailPopUp.subscribe((disable: boolean) => {
      this.showEmailPopUp = !disable;
    });
  }

  private isLowEndDevice(): boolean {
    // Simple heuristic to detect low-end devices
    const connection = (navigator as any).connection;
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;
    const deviceMemory = (navigator as any).deviceMemory || 4;
    
    return (
      hardwareConcurrency < 4 ||
      deviceMemory < 4 ||
      (connection && connection.effectiveType === 'slow-2g') ||
      (connection && connection.effectiveType === '2g') ||
      // Additional mobile-specific checks
      /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    );
  }

  get getWesScoreLabel() {
    if(this.wesScore >= 70) {
      return 'Excellent';
    }
    else if(this.wesScore >= 40) {
      return 'Good';
    }
    else if(this.wesScore >= 25) {
      return 'Medium';
    }
    else {
      return 'Needs Improvement';
    }
  }

  getPersonalizedLabel(score: number) {
    if(score >= 70) {
      return 'High Priority';
    }
    else if(score >= 40) {
      return 'Medium Priority';
    }
    else {
      return 'Low Priority';
    }
  }

  goBack() {
    this._router.navigate(['/']);
  }



}
