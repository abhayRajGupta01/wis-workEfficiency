import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DataService } from '../../services/data.service';
import { EmailComponent } from '../email/email.component';
import { Router } from '@angular/router';
import { ReportsService } from '../../services/reports.service';

@Component({
  selector: 'app-user-report',
  imports: [CommonModule, EmailComponent],
  templateUrl: './user-report.component.html',
  styleUrl: './user-report.component.scss'
})
export class UserReportComponent implements OnInit {

  Object = Object; // Make Object available in template
  showEmailPopUp: boolean = true;
  isMobile: boolean = false;
  wesScore: number = 0;

  additionalDeskNeeded: number = 0;
  deskToEmployeeRatio: string = '1:10';
  additionalMeetingRoomsNeeded: number = 0;
  growthProjection: number = 0;
  scoreData: any;

  wesSubScores = {
    1: {
      id: 1,
      icon: 'assets/wes-sub-score-1.svg',
      title: 'Space Utilization',
      score: 0
    },
    2: {
      id: 2,
      icon: 'assets/wes-sub-score-2.svg',
      title: 'Workplace Technology',
      score: 0
    },
    3: {
      id: 3,
      icon: 'assets/wes-sub-score-3.svg',
      title: 'Workplace Policy',
      score: 0
    },
    4: {
      id: 4,
      icon: 'assets/wes-sub-score-4.svg',
      title: 'Workplace Sustainability',
      score: 0
    }
  }

  personalizedRecommendations = {
    1: {
      id: 1,
      title: 'Implement Smart Analysis',
      description: 'Get real-time insights into space utilization and employee behavior',
      icon: 'assets/recommendation-1.svg',
      priority: 'High Priority'
    },
    2: {
      id: 2,
      title: 'Optimize Space Layout',
      description: 'Redesign your workplace based on actual usage patterns',
      icon: 'assets/recommendation-2.svg',
      priority: 'High Priority'
    },
    3: {
      id: 3,
      title: 'Automate Booking Systems',
      description: 'Streamline desk and meeting room reservations',
      icon: 'assets/recommendation-1.svg',
      priority: 'High Priority'
    },
    
  }

  constructor(
    private _dataService: DataService, 
    private _router: Router, 
    private _reportsService: ReportsService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isMobile = isPlatformBrowser(this.platformId) ? window.innerWidth < 768 : false;
    this.scoreData = this._reportsService.getScoreData();
  }

  ngOnInit(): void {
    if(!(this.scoreData && this.Object.keys(this.scoreData).length !== 0)) {
      this._router.navigate(['/']);
      return; // Early return to prevent further execution during SSR
    }

    // Detect low-end devices and disable animations for better performance (only in browser)
    if (isPlatformBrowser(this.platformId) && this.isLowEndDevice()) {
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

    const totalQuestionScore = this.scoreData.question2 + this.scoreData.question3 + this.scoreData.question4 + this.scoreData.question6 + this.scoreData.question8 + this.scoreData.question9 + this.scoreData.question10 + this.scoreData.question11 + this.scoreData.question12 + this.scoreData.question13;
    const totalCategoryScore = this._reportsService.workPlaceTotalDataEfficiencyScore + this._reportsService.workPlaceTotalPolicyScore + this._reportsService.workPlaceTotalTechnologyScore + this._reportsService.workPlaceTotalSustainabilityScore;
    this.wesScore = Math.round((totalQuestionScore / totalCategoryScore) * 100);
    this.additionalDeskNeeded = this.scoreData.question5Desk;
    this.additionalMeetingRoomsNeeded = this.scoreData.question5MeetingRoom;
    this.growthProjection = this.scoreData.question5;

    this.wesSubScores[1].score = Math.round(((this.scoreData.question2 + this.scoreData.question3 + this.scoreData.question4)/this._reportsService.workPlaceTotalDataEfficiencyScore)*100);
    this.wesSubScores[2].score = Math.round(((this.scoreData.question6 + this.scoreData.question8)/this._reportsService.workPlaceTotalTechnologyScore)*100);
    this.wesSubScores[3].score = Math.round(((this.scoreData.question9 + this.scoreData.question10 + this.scoreData.question11)/this._reportsService.workPlaceTotalPolicyScore)*100);
    this.wesSubScores[4].score = Math.round(((this.scoreData.question12 + this.scoreData.question13)/this._reportsService.workPlaceTotalSustainabilityScore)*100);

    this.personalizedRecommendations[1].priority = this._dataService.getSmartAnalysisPriority(this.scoreData.question9);
    this.personalizedRecommendations[2].priority = this._dataService.getSmartAnalysisPriority(this.scoreData.question3);
    if(this.scoreData.question10Option.includes('Workspace & Resource Booking')) {
      this.personalizedRecommendations[3].priority = 'On Track';
    } else {
      this.personalizedRecommendations[3].priority = 'High Priority';
    }
    const empGrowth = this.scoreData.question5Employee;
    this.deskToEmployeeRatio = `1:${(empGrowth/this.scoreData.question1Desk).toFixed(2)}`;
  }

  private isLowEndDevice(): boolean {
    // Only run in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    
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

  get getWesScoreThemeClass() {
    const label = this.getWesScoreLabel;
    switch(label) {
      case 'Excellent':
        return 'theme-excellent';
      case 'Good':
        return 'theme-good';
      case 'Medium':
        return 'theme-medium';
      case 'Needs Improvement':
        return 'theme-needs-improvement';
      default:
        return 'theme-medium';
    }
  }

  getSpaceLayoutPriority(score: number) {
    if(score < 50) {
      return 'High Priority';
    }
    else if(score >= 50 && score <= 85) {
      return 'Needs Attention';
    }
    else if(score > 85 && score <= 100) {
      return 'On Track';
    }
    else {
      return 'High Priority';
    }
  }
  

  goBack() {
    this._router.navigate(['/']);
  }



}