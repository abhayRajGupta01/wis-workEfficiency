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
  wesScore: number = 0;

  smartAnaysisScore: number = 0;
  spaceLayoutScore: number = 0;
  bookingSystemScore: number = 0;

  additionalDeskNeeded: number = 0;
  deskToEmployeeRatio: number = 0;
  additionalMeetingRoomsNeeded: number = 0;
  growthProjection: number = 0;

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
      title: 'Technology',
      score: 0
    },
    3: {
      id: 3,
      icon: 'assets/wes-sub-score-3.svg',
      title: 'Policy',
      score: 0
    },
    4: {
      id: 4,
      icon: 'assets/wes-sub-score-4.svg',
      title: 'Sustainability',
      score: 0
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
    const userData = this._dataService.getUserData();
    if (userData.email) {
      this.showEmailPopUp = false;
    }

    this._dataService.disableEmailPopUp.subscribe((disable: boolean) => {
      this.showEmailPopUp = !disable;
    });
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
