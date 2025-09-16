import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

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

  disableEmailPopUp: Subject<boolean> = new Subject<boolean>();

  constructor() { }

  saveFormData(data: FormAnswer[]): void {
    this.formData = data;
    
    // Also save to localStorage for persistence
    localStorage.setItem('wecFormData', JSON.stringify(data));
    
    console.log('Form data saved to DataService:', data);
  }

  getFormData(): FormAnswer[] {
    // Try to get from localStorage first
    const savedData = localStorage.getItem('wecFormData');
    if (savedData) {
      this.formData = JSON.parse(savedData);
    }
    
    return this.formData;
  }

  clearFormData(): void {
    this.formData = [];
    localStorage.removeItem('wecFormData');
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

  getUserData(): UserData {
    return this._userData;
  }
}
