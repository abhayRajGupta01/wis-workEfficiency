import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';

interface ConfettiParticle {
  left: number;
  delay: number;
  color: string;
}

@Component({
  selector: 'app-email',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './email.component.html',
  styleUrl: './email.component.scss'
})
export class EmailComponent implements OnInit {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);
  private router = inject(Router);
  
  emailForm: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  confettiParticles: ConfettiParticle[] = [];

  constructor() {
    this.emailForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[a-zA-Z\s]+$/)]],
      company: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    this.generateConfetti();
  }

  private generateConfetti() {
    const colors = [
      '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57',
      '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3', '#ff9f43',
      '#10ac84', '#ee5a24', '#0984e3', '#6c5ce7', '#a29bfe'
    ];
    
    this.confettiParticles = Array.from({ length: 50 }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 3,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  get nameControl() {
    return this.emailForm.get('name');
  }

  get companyControl() {
    return this.emailForm.get('company');
  }

  get emailControl() {
    return this.emailForm.get('email');
  }

  getFieldError(fieldName: string): string {
    const control = this.emailForm.get(fieldName);
    if (control?.errors && control.touched) {
      if (control.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (control.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (control.errors['minlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least 2 characters`;
      }
      if (control.errors['pattern']) {
        return 'Name should contain only letters and spaces';
      }
    }
    return '';
  }

  onSubmit(): void {
    if (this.emailForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      // Simulate API call delay for better UX
      setTimeout(() => {
        const userData = {
          name: this.nameControl?.value.trim(),
          companyName: this.companyControl?.value.trim(),
          email: this.emailControl?.value.trim()
        };
        
        this.dataService.setUserData(userData);
        this.submitSuccess = true;
        this.isSubmitting = false;
        
        // Navigate to user report after success animation
        setTimeout(() => {
          this.dataService.disableEmailPopUp.next(true);
        }, 1500);
      }, 1000);
    } else {
      // Mark all fields as touched to show validation errors
      this.emailForm.markAllAsTouched();
    }
  }
}
