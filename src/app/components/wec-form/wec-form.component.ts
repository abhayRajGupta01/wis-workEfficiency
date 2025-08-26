import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wec-form',
  standalone: true,
  templateUrl: './wec-form.component.html',
  styleUrl: './wec-form.component.scss'
})
export class WecFormComponent {

  isMobile = false;

  activeTab = 1;
  count = 4;
  totalCount = 13;

  tabList = [
    {
      id: 1,
      title: 'Workplace Data',
      selectedAsset: 'assets/wec-form/workplace-data.svg',
      unselectedAsset: 'assets/wec-form/workplace-data-unselected.svg'
    },
    {
      id: 2,
      title: 'Workplace Policy',
      selectedAsset: 'assets/wec-form/workplace-policy.svg',
      unselectedAsset: 'assets/wec-form/workplace-policy-unselected.svg'
    },
    {
      id: 3,
      title: 'Workplace Technology',
      selectedAsset: 'assets/wec-form/workplace-technology.svg',
      unselectedAsset: 'assets/wec-form/workplace-technology-unselected.svg'
    },
    {
      id: 4,
      title: 'Sustainability & Accessibility',
      selectedAsset: 'assets/wec-form/sustainability-accessibility.svg',
      unselectedAsset: 'assets/wec-form/sustainability-accessibility-unselected.svg'
    }
  ]
  
  constructor(private router: Router) {
    this.isMobile = window.innerWidth < 768;
  }

  selectTab(tabId: number) {
    this.activeTab = tabId;
  }
  
  goBack() {
    this.router.navigate(['/']);
  }

  getProgressArray(): number[] {
    return Array.from({ length: this.totalCount }, (_, i) => i);
  }
}
