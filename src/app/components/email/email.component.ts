import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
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
      name: ['', [
        Validators.required, 
        Validators.minLength(2),
        Validators.maxLength(50),
        Validators.pattern(/^[a-zA-Z\s]+$/),
        this.noScriptValidator.bind(this)
      ]],
      company: ['', [
        Validators.required, 
        Validators.minLength(2),
        Validators.maxLength(100),
        Validators.pattern(/^[a-zA-Z0-9\s\-&.,()]+$/),
        this.noScriptValidator.bind(this)
      ]],
      email: ['', [
        Validators.required,
        Validators.maxLength(254),
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        this.noScriptValidator.bind(this),
        this.companyEmailValidator.bind(this)
      ]]
    });
  }

  ngOnInit() {
    this.generateConfetti();
  }

  // VAPT Security Validator - prevents script injection and malicious code
  noScriptValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const value = control.value.toString().toLowerCase();
    
    // Common script injection patterns
    const maliciousPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /vbscript:/gi,
      /onload\s*=/gi,
      /onerror\s*=/gi,
      /onclick\s*=/gi,
      /onmouseover\s*=/gi,
      /onfocus\s*=/gi,
      /onblur\s*=/gi,
      /onchange\s*=/gi,
      /onsubmit\s*=/gi,
      /<iframe\b/gi,
      /<object\b/gi,
      /<embed\b/gi,
      /<link\b/gi,
      /<meta\b/gi,
      /<style\b/gi,
      /expression\s*\(/gi,
      /url\s*\(/gi,
      /import\s*\(/gi,
      /eval\s*\(/gi,
      /alert\s*\(/gi,
      /confirm\s*\(/gi,
      /prompt\s*\(/gi,
      /document\./gi,
      /window\./gi,
      /location\./gi,
      /history\./gi,
      /navigator\./gi,
      /console\./gi,
      /setTimeout/gi,
      /setInterval/gi,
      /Function\s*\(/gi,
      /constructor/gi,
      /prototype/gi,
      /__proto__/gi,
      /data:text\/html/gi,
      /data:application\/javascript/gi,
      /\bsql\b.*(\bunion\b|\bselect\b|\binsert\b|\bupdate\b|\bdelete\b|\bdrop\b)/gi,
      /('|(\\x27)|(\\x2527))/gi, // SQL injection quotes
      /(;|\||`|&|\$|\(|\)|<|>|\{|\}|\[|\]|\\)/g, // Special characters that could be used in injection
      /\b(exec|execute|sp_|xp_)\b/gi, // SQL stored procedures
      /%3C|%3E|%22|%27|%3B|%7C|%60|%26|%24|%28|%29|%7B|%7D|%5B|%5D/gi // URL encoded malicious chars
    ];

    // Check for malicious patterns
    for (const pattern of maliciousPatterns) {
      if (pattern.test(value)) {
        return { maliciousInput: true };
      }
    }

    // Check for excessive special characters (potential obfuscation)
    const specialCharCount = (value.match(/[<>{}[\]();'"\\\/\|`~!@#$%^&*+=]/g) || []).length;
    const totalLength = value.length;
    if (totalLength > 0 && (specialCharCount / totalLength) > 0.3) {
      return { suspiciousInput: true };
    }

    // Check for base64 encoded content (potential payload)
    const base64Pattern = /^[A-Za-z0-9+/]*={0,2}$/;
    if (value.length > 20 && base64Pattern.test(value.replace(/\s/g, ''))) {
      return { encodedInput: true };
    }

    return null;
  }

  // Company Email Validator - blocks personal email providers
  companyEmailValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) {
      return null;
    }

    const email = control.value.toString().toLowerCase();
    const domain = email.split('@')[1];
    
    if (!domain) {
      return null; // Let other validators handle invalid format
    }

    // List of blocked personal email providers
    const blockedDomains = [
      // Gmail variants
      'gmail.com', 'googlemail.com',
      
      // Yahoo variants
      'yahoo.com', 'yahoo.co.uk', 'yahoo.ca', 'yahoo.com.au', 'yahoo.de', 
      'yahoo.fr', 'yahoo.it', 'yahoo.es', 'yahoo.co.in', 'yahoo.com.br',
      'ymail.com', 'rocketmail.com',
      
      // Outlook/Hotmail variants
      'outlook.com', 'outlook.co.uk', 'outlook.fr', 'outlook.de', 'outlook.it',
      'outlook.es', 'outlook.com.au', 'outlook.co.in', 'outlook.com.br',
      'hotmail.com', 'hotmail.co.uk', 'hotmail.fr', 'hotmail.de', 'hotmail.it',
      'hotmail.es', 'hotmail.com.au', 'hotmail.co.in', 'hotmail.com.br',
      'live.com', 'live.co.uk', 'live.fr', 'live.de', 'live.it', 'live.es',
      'live.com.au', 'live.co.in', 'live.com.br', 'msn.com',
      
      // Other common personal email providers
      'aol.com', 'aol.co.uk', 'aol.de', 'aol.fr',
      'icloud.com', 'me.com', 'mac.com',
      'protonmail.com', 'proton.me',
      'mail.com', 'email.com',
      'tutanota.com', 'tutamail.com',
      'fastmail.com', 'fastmail.fm',
      'gmx.com', 'gmx.de', 'gmx.net',
      'web.de', 't-online.de',
      'yandex.com', 'yandex.ru',
      'mail.ru', 'list.ru',
      'qq.com', '163.com', '126.com',
      'naver.com', 'daum.net',
      'rediffmail.com', 'rediff.com',
      'inbox.com', 'hey.com',
      'tempmail.org', '10minutemail.com', 'guerrillamail.com', // Temporary email services
      'mailinator.com', 'maildrop.cc', 'temp-mail.org'
    ];

    // Check if the domain is in the blocked list
    if (blockedDomains.includes(domain)) {
      return { personalEmail: true };
    }

    // Additional check for common patterns of personal email services
    const personalEmailPatterns = [
      /^.*gmail\..*$/,
      /^.*yahoo\..*$/,
      /^.*outlook\..*$/,
      /^.*hotmail\..*$/,
      /^.*live\..*$/,
      /^.*temp.*mail.*$/,
      /^.*disposable.*$/,
      /^.*throwaway.*$/
    ];

    for (const pattern of personalEmailPatterns) {
      if (pattern.test(domain)) {
        return { personalEmail: true };
      }
    }

    return null;
  }

  // Sanitize input to remove potentially harmful characters
  private sanitizeInput(input: string): string {
    if (!input) return input;
    
    return input
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/vbscript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/[<>{}[\]();'"\\\/\|`~]/g, '') // Remove dangerous special chars
      .trim();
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
      // Security validation errors (highest priority)
      if (control.errors['maliciousInput']) {
        return 'Invalid input detected. Please remove any scripts or special characters.';
      }
      if (control.errors['suspiciousInput']) {
        return 'Input contains too many special characters. Please use only standard text.';
      }
      if (control.errors['encodedInput']) {
        return 'Encoded content is not allowed. Please enter plain text only.';
      }
      if (control.errors['personalEmail']) {
        return 'Please use your work email address. Personal emails (Gmail, Yahoo, Outlook, etc.) are not allowed.';
      }
      
      // Standard validation errors
      if (control.errors['required']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      }
      if (control.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (control.errors['minlength']) {
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least 2 characters`;
      }
      if (control.errors['maxlength']) {
        const maxLength = fieldName === 'email' ? 254 : fieldName === 'company' ? 100 : 50;
        return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} cannot exceed ${maxLength} characters`;
      }
      if (control.errors['pattern']) {
        if (fieldName === 'email') {
          return 'Please enter a valid email address with a proper domain (e.g., user@company.com)';
        } else if (fieldName === 'company') {
          return 'Company name can only contain letters, numbers, spaces, and basic punctuation';
        }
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
          name: this.sanitizeInput(this.nameControl?.value.trim()),
          companyName: this.sanitizeInput(this.companyControl?.value.trim()),
          email: this.sanitizeInput(this.emailControl?.value.trim())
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
