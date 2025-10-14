import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Subject, Observable, from } from 'rxjs';

interface FormAnswer {
  questionId: number;
  question: string;
  answer: any;
  optionSelected?: string;
  optionNumber?: number | number[];
}

interface UserData {
  name: string;
  companyName: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private formData: FormAnswer[] = [];

  private _userData: UserData = {
    name: '',
    companyName: '',
    email: ''
  }

  private webAppUrl = 'https://script.google.com/macros/s/AKfycbxMv2Dqrq1gYIDV9hIOY-7AMezEGDnJBAKtV6ZL1RksJ9y5_PnzCnGTmf1-Upe_97dj/exec';

  disableEmailPopUp: Subject<boolean> = new Subject<boolean>();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  saveFormData(data: FormAnswer[]): void {
    this.formData = data;
    
    // Also save to localStorage for persistence (only in browser)
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('wecFormData', JSON.stringify(data));
    }
    
    console.log('Form data saved to DataService:', data);
  }

  getFormData(): FormAnswer[] {
    // Try to get from localStorage first (only in browser)
    if (isPlatformBrowser(this.platformId)) {
      const savedData = localStorage.getItem('wecFormData');
      if (savedData) {
        this.formData = JSON.parse(savedData);
      }
    }
    
    return this.formData;
  }

  clearFormData(): void {
    this.formData = [];
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('wecFormData');
    }
    console.log('Form data cleared from DataService and localStorage');
  }

  clearUserData(): void {
    this._userData = {
      name: '',
      companyName: '',
      email: ''
    }
  }

  setUserData(data: UserData): void {
    this._userData = data;
  }

  getSmartAnalysisPriority(score: number) {
    if(score === 20) {
      return 'High Priority';
    }
    else if(score === 30) {
      return 'Needs Attention';
    }
    else if(score === 50) {
      return 'On Track';
    }
    else {
      return 'High Priority';
    }
  }

  saveDataInSheet(data: any): Observable<any> {
    return from(
      fetch(this.webAppUrl, {
        method: 'POST',
        body: JSON.stringify(data)
      }).then(res => res.json())
    );
  }

  getUserData(): UserData {
    return this._userData;
  }
}
