import { Component, ViewChild, ElementRef, AfterViewInit, OnDestroy, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray, FormControl, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';
import { LoaderComponent } from '../loader/loader.component';
import { ReportsService } from '../../services/reports.service';

interface QuestionChild {
  id: number;
  description: string;
  title?: string;
}

interface FormAnswer {
  questionId: number;
  question: string;
  answer: any;
  optionSelected?: string;
  optionNumber?: number | number[];
}

@Component({
  selector: 'app-wec-form',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, LoaderComponent],
  templateUrl: './wec-form.component.html',
  styleUrl: './wec-form.component.scss'
})
export class WecFormComponent implements AfterViewInit, OnDestroy, OnInit {

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  @ViewChild('tabContainer') tabContainer!: ElementRef;

  isMobile = false;
  activeTab = 1;
  count = 0; // Start with 0 since no questions have default values now
  totalCount = 13;
  
  private isScrollingProgrammatically = false;
  private intersectionObserver!: IntersectionObserver;
  private question5DefaultSet = false;
  private question6DefaultSet = false;

  // Form Group
  wecForm!: FormGroup;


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
      unselectedAsset: 'assets/wec-form/workplace-policy-unselected.svg',
      children: [
        {

        }
      ]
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
  ];

  questions = [
    {
      id: 1,
      question: "What's your total office space?",
      description: "Help us understand the scale of your workplace",
      required: true
    },
    {
      id: 2,
      question: "How does your workspace setup typically function over the course of a week?",
      description: "",
      required: true
    },
    {
      id: 3,
      question: "What industry does your organization belong to?",
      description: "",
      required: true
    },
    {
      id: 4,
      question: "How many meeting rooms do you have?",
      description: "Tell us about your collaboration spaces",
      required: true
    },
    {
      id: 5,
      question: "How do you see your company's employee growth projection by the next financial year?",
      description: "Understanding your expected workforce changes",
      required: true
    },
    {
      id: 6,
      question: "How do employees navigate in-office days for collaboration?",
      description: "Understanding workplace collaboration patterns",
      required: true
    },
    {
      id: 7,
      question: "How aligned is your workspace strategy with your industry's needs?",
      description: "Understanding workplace collaboration patterns",
      required: true,
      children : [
        {
          id: 1,
          title: '',
          description: 'We prioritize flexibility for our employees'
        },
        {
          id: 2,
          title: '',
          description: 'We rely on fixed and dedicated spaces.'
        },
        {
          id: 3,
          title: '',
          description: 'Project-based / rotational schedules based on the project needs'
        }
      ]
    },
    {
      id: 8,
      question: "How does leadership balance mandating policies and giving teams flexibility to act locally?",
      description: "Understanding communication methods for policy updates",
      required: true,
      children : [
        {
          id: 1,
          title: '',
          description: 'Clear mandates from the global admin team'
        },
        {
          id: 2,
          title: '',
          description: 'Business or department managers tailor locally'
        },
        {
          id: 3,
          title: '',
          description: 'Office-level admins set policies'
        }
      ]
    },
    {
      id: 9,
      question: "How effectively does your workplace technology support your short, mid, and long-term planning?",
      description: "Understanding how technology supports your strategic planning",
      required: true,
      children : [
        {
          id: 1,
          title: '',
          description: 'Keeping our daily work running smoothly.'
        },
        {
          id: 2,
          title: '',
          description: 'Bringing insights to inform quarterly adjustments.'
        },
        {
          id: 3,
          title: '',
          description: 'Helping us forecasting trends to shape strategy.'
        }
      ]
    },
    {
      id: 10,
      question: "How do teams maintain remote/in-office connectivity?",
      description: "Understanding communication tools and platforms used",
      required: true,
      children: [
        {
          id: 1,
          title: 'Team Chat & Messaging',
          description: 'Real-time text/chat channels and direct messages (Slack/Teams).'
        },
        {
          id: 2,
          title: 'Video Conferencing',
          description: 'Scheduled or ad-hoc video/voice meetings and webinars (Zoom/Meet).'
        },
        {
          id: 3,
          title: 'Email & Calendar',
          description: 'Corporate email, calendaring and scheduling (Outlook/Gmail).'
        },
        {
          id: 4,
          title: 'Document Collaboration & Cloud Storage',
          description: 'Shared docs, drives and real-time editing.'
        },
        {
          id: 5,
          title: 'Project & Task Management',
          description: 'Work boards, tasks, timelines and sprints (Asana/Monday).'
        },
        {
          id: 6,
          title: 'Workspace & Resource Booking',
          description: 'Desk/room/parking reservations & floor plan views.'
        }
      ]
    },
    {
      id: 11,
      question: "How do you currently track workplace resource utilization? ",    
      description: "Understanding your data collection methods",
      required: true,
      children : [
        {
          id: 1,
          title: '',
          description: 'Through Workplace Management Software Dashboards'
        },
        {
          id: 2,
          title: '',
          description: 'Through periodic surveys and observations'
        },
        {
          id: 3,
          title: '',
          description: 'Through Excel spreadsheets and manual logging'
        }
      ]
    },
    {
      id: 12,
      question: "We know energy management can be challenging—what methods do you currently use to monitor and control consumption in your workspace?",
      description: "Understanding energy efficiency practices",
      required: true,
      children : [
        {
          id: 1,
          title: '',
          description: 'We rely on a Building Management System (BMS) for real-time control.'
        },
        {
          id: 2,
          title: '',
          description: 'We review monthly utility reports and bills to guide our decisions.'
        },
        {
          id: 3,
          title: '',
          description: "We haven't set up a formal energy-monitoring process yet."
        }
      ]
    },
    {
      id: 13,
      question: "How does design accommodate diverse needs?",
      description: "Understanding space optimization and cost management strategies",
      required: true,
      children : [
        {
          id: 1,
          title: '',
          description: 'Follows basic accessibility standards'
        },
        {
          id: 2,
          title: '',
          description: 'Adjustments made when requested'
        },
        {
          id: 3,
          title: '',
          description: 'Inclusivity is built into the design from the start'
        }
      ]
      
    }
  ];

  growthPercentage: number = 10;
  fillPercent: number = 0;
  selectedDays: number = 3;
  daysFill: number = 0;

  showLoader: boolean = false;
  
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private dataService: DataService,
    private reportsService: ReportsService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isMobile = isPlatformBrowser(this.platformId) ? window.innerWidth < 768 : false;
    this.initializeForm();
  }
  
  ngOnInit(): void {
    this.updateProgressCount();
    this.dataService.clearFormData();
    this.dataService.clearUserData();
  }

  private initializeForm(): void {
    this.wecForm = this.fb.group({
      // Question 1 - Office space details
      question1_desks: ['', Validators.required],
      question1_employees: ['', Validators.required],
      
      // Question 2 - Workspace setup
      question2_setup: ['', Validators.required],
      
      // Question 3 - Industry
      question3_industry: ['', Validators.required],
      
      // Question 4 - Meeting rooms
      question4_meetingRooms: ['', Validators.required],
      
      // Question 5 - Growth projection
      question5_growth: ['', Validators.required],
      
      // Question 6 - In-office days
      question6_days: ['', Validators.required],
      
      // Question 7 - Collaboration approach
      question7_approach: ['', Validators.required],
      
      // Question 8 - Leadership balance
      question8_leadership: ['', Validators.required],
      
      // Question 9 - Technology effectiveness
      question9_technology: ['', Validators.required],
      
      // Question 10 - Connectivity tools (multiple selection)
      question10_tools: this.fb.array([]),
      
      // Question 11 - Resource tracking
      question11_tracking: ['', Validators.required],
      
      // Question 12 - Energy management
      question12_energy: ['', Validators.required],
      
      // Question 13 - Design accommodation
      question13_design: ['', Validators.required]
    });

    // Initialize Question 10 FormArray for multiple selections
    this.initializeQuestion10();

    // Subscribe to form changes to update progress
    this.wecForm.valueChanges.subscribe(() => {
      this.updateProgressCount();
    });
  }

  private initializeQuestion10(): void {
    const question10Array = this.wecForm.get('question10_tools') as FormArray;
    const question10Options = this.questions.find(q => q.id === 10)?.children || [];
    
    question10Options.forEach(() => {
      question10Array.push(new FormControl(false));
    });
  }

  get question10FormArray(): FormArray {
    return this.wecForm.get('question10_tools') as FormArray;
  }

  private updateProgressCount(): void {
    let completedCount = 0;

    // Check Question 1 (both fields required - desks AND employees)
    const desksValue = this.wecForm.get('question1_desks')?.value;
    const employeesValue = this.wecForm.get('question1_employees')?.value;
    if (desksValue && employeesValue && 
        desksValue !== '' && employeesValue !== '' && 
        desksValue > 0 && employeesValue > 0) {
      completedCount++;
    }

    // Check Questions 2-9, 11-13 (single field each)
    const singleFieldQuestions = [
      'question2_setup', 'question3_industry', 'question4_meetingRooms', 
      'question5_growth', 'question6_days', 'question7_approach', 
      'question8_leadership', 'question9_technology', 'question11_tracking', 
      'question12_energy', 'question13_design'
    ];

    singleFieldQuestions.forEach(fieldName => {
      const control = this.wecForm.get(fieldName);
      // Regular validation for all questions now
      if (control?.value !== '' && control?.value !== null && control?.value !== 0) {
        completedCount++;
      }
    });

    // Check Question 10 (at least one checkbox selected)
    const question10Array = this.question10FormArray;
    const hasSelectedTool = question10Array.controls.some(control => control.value === true);
    if (hasSelectedTool) {
      completedCount++;
    }

    this.count = completedCount;
  }

  // Question-specific methods
  onQuestion1Change(): void {
    // Prevent negative values for question 1 inputs
    const desksControl = this.wecForm.get('question1_desks');
    const employeesControl = this.wecForm.get('question1_employees');
    
    if (desksControl && desksControl.value < 0) {
      desksControl.setValue(0);
    }
    
    if (employeesControl && employeesControl.value < 0) {
      employeesControl.setValue(0);
    }
    
    this.updateProgressCount();
  }

  onQuestion2Select(setupType: string): void {
    this.wecForm.patchValue({ question2_setup: setupType });
  }

  onQuestion3Select(industry: string): void {
    this.wecForm.patchValue({ question3_industry: industry });
  }

  onQuestion4Change(): void {
    // Prevent negative values for question 4 input
    const meetingRoomsControl = this.wecForm.get('question4_meetingRooms');
    
    if (meetingRoomsControl && meetingRoomsControl.value < 0) {
      meetingRoomsControl.setValue(0);
    }
    
    this.updateProgressCount();
  }

  onGrowthChange(event: any): void {
    if(!this.growthPercentage) {
      this.growthPercentage = 0;
    }
    if (this.growthPercentage > 100) this.growthPercentage = 100;
    if (this.growthPercentage < -50) this.growthPercentage = -50;
    
    this.wecForm.patchValue({ question5_growth: this.growthPercentage });
    this.calculateFill();
  }

  onDaysChange(): void {
    this.wecForm.patchValue({ question6_days: this.selectedDays });
    // Update visual progress bar
    const min = 1;
    const max = 5;
    this.daysFill = ((this.selectedDays - min) / (max - min)) * 100;
  }

  onQuestion7Select(optionId: number): void {
    const option = this.questions.find(q => q.id === 7)?.children?.find(c => c.id === optionId);
    this.wecForm.patchValue({ question7_approach: option?.description });
  }

  onQuestion8Select(optionId: number): void {
    const option = this.questions.find(q => q.id === 8)?.children?.find(c => c.id === optionId);
    this.wecForm.patchValue({ question8_leadership: option?.description });
  }

  onQuestion9Select(optionId: number): void {
    const option = this.questions.find(q => q.id === 9)?.children?.find(c => c.id === optionId);
    this.wecForm.patchValue({ question9_technology: option?.description });
  }

  onQuestion10Change(index: number, checked: boolean): void {
    const question10Array = this.question10FormArray;
    question10Array.at(index).setValue(checked);
  }

  onQuestion10ContainerClick(index: number): void {
    const question10Array = this.question10FormArray;
    const currentValue = question10Array.at(index).value;
    question10Array.at(index).setValue(!currentValue);
  }

  onQuestion11Select(optionId: number): void {
    const option = this.questions.find(q => q.id === 11)?.children?.find(c => c.id === optionId);
    this.wecForm.patchValue({ question11_tracking: option?.description });
  }

  onQuestion12Select(optionId: number): void {
    const option = this.questions.find(q => q.id === 12)?.children?.find(c => c.id === optionId);
    this.wecForm.patchValue({ question12_energy: option?.description });
  }

  onQuestion13Select(optionId: number): void {
    const option = this.questions.find(q => q.id === 13)?.children?.find(c => c.id === optionId);
    this.wecForm.patchValue({ question13_design: option?.description });
  }

  // Form submission
  get isFormComplete(): boolean {
    return this.count === this.totalCount;
  }

  onSubmit(): void {
    if (this.wecForm.valid && this.isFormComplete) {
      const formData = this.prepareFormData();
      
      // Sort formData array by questionId
      const sortedFormData = formData.sort((a, b) => a.questionId - b.questionId);
      
      // Save to data service
      this.dataService.saveFormData(sortedFormData);
      const reportsData = this.reportsService.calculationOfWorkPlaceTotalScore(sortedFormData);
      console.log(reportsData);

      this.resetForm();
      
      this.showLoader = true;
      setTimeout(() => {
        this.showLoader = false;
        this.router.navigate(['/user-report']);
      }, 12000);
    } else {
      alert('Please complete all required fields before submitting.');
    }
  }

  resetForm(): void {
    // Reset form to initial state
    this.wecForm.reset();
    
    // Reset component properties to initial state
    this.growthPercentage = 10;
    this.selectedDays = 3;
    this.fillPercent = 0;
    this.daysFill = 0;
    this.count = 0; // Start with 0 since no questions have default values now
    
    // Reset default value flags
    this.question5DefaultSet = false;
    this.question6DefaultSet = false;
    
    // Recalculate visual indicators
    this.calculateFill();
    this.updateProgress();
  }

  private prepareFormData(): FormAnswer[] {
    const formValue = this.wecForm.value;
    const answers: FormAnswer[] = [];

    // Question 1
    answers.push({
      questionId: 1,
      question: this.questions[0].question,
      answer: {
        desks: formValue.question1_desks,
        employees: formValue.question1_employees
      }
    });

    // Question 2
    answers.push({
      questionId: 2,
      question: this.questions[1].question,
      answer: formValue.question2_setup,
      optionSelected: formValue.question2_setup
    });

    // Question 3
    answers.push({
      questionId: 3,
      question: this.questions[2].question,
      answer: formValue.question3_industry,
      optionSelected: formValue.question3_industry
    });

    // Question 4
    answers.push({
      questionId: 4,
      question: this.questions[3].question,
      answer: formValue.question4_meetingRooms
    });

    // Question 5
    answers.push({
      questionId: 5,
      question: this.questions[4].question,
      answer: formValue.question5_growth
    });

    // Question 6
    answers.push({
      questionId: 6,
      question: this.questions[5].question,
      answer: formValue.question6_days
    });

    // Questions 7-9, 11-13 (with children options)
    const questionsWithChildren = [7, 8, 9, 11, 12, 13];
    const formFields = ['question7_approach', 'question8_leadership', 'question9_technology', 
                       'question11_tracking', 'question12_energy', 'question13_design'];

    questionsWithChildren.forEach((qId, index) => {
      const question = this.questions.find(q => q.id === qId);
      const fieldName = formFields[index];
      const selectedOption = question?.children?.find(c => c.description === formValue[fieldName]);
      
      answers.push({
        questionId: qId,
        question: question?.question || '',
        answer: formValue[fieldName],
        optionSelected: selectedOption?.description,
        optionNumber: selectedOption?.id
      });
    });

    // Question 10 (multiple selections)
    const question10 = this.questions.find(q => q.id === 10);
    const selectedTools: string[] = [];
    const selectedToolNumbers: number[] = [];
    
    formValue.question10_tools.forEach((selected: boolean, index: number) => {
      if (selected && question10?.children?.[index]) {
        selectedTools.push(question10.children[index].title || question10.children[index].description);
        selectedToolNumbers.push(question10.children[index].id);
      }
    });

    answers.push({
      questionId: 10,
      question: question10?.question || '',
      answer: selectedTools,
      optionSelected: selectedTools.join(', '),
      optionNumber: selectedToolNumbers
    });

    return answers;
  }

  updateProgress(event?: Event) {
    const value = event && (event.target as HTMLInputElement).value
      ? Number((event.target as HTMLInputElement).value)
      : this.selectedDays;

    const min = 1;
    const max = 5;
    const v = Math.min(max, Math.max(min, Number(value)));
    this.selectedDays = v;

    this.daysFill = ((this.selectedDays - min) / (max - min)) * 100;
    
    // Update form value directly without calling onDaysChange to avoid infinite loop
    this.wecForm.patchValue({ question6_days: this.selectedDays });
  }

  updateSliderFill(event: Event) {
    this.calculateFill();
  }

  private calculateFill() {
    this.fillPercent = ((this.growthPercentage + 50) / 150) * 100;
  }

  ngAfterViewInit() {
    // Only setup intersection observer in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.setupIntersectionObserver();
    }
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }

  private setupIntersectionObserver() {
    // Only run in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    if (this.scrollContainer) {
      
      // Create intersection observer with the container as root
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          this.handleIntersectionChanges(entries);
        },
        {
          root: this.scrollContainer?.nativeElement,
          rootMargin: '0px 0px -50% 0px', // Trigger when element is in top 50% of container
          threshold: 0.1
        }
      );
      
      // Observe all question elements
      const questions = this.scrollContainer?.nativeElement?.querySelectorAll('.form-question');
      questions.forEach((question: Element) => {
        this.intersectionObserver.observe(question);
      });
      
    } else {
      console.error('Scroll container not found!');
    }
  }

  private handleIntersectionChanges(entries: IntersectionObserverEntry[]) {
    if (this.isScrollingProgrammatically) return;
    
    // Check for questions 5 and 6 coming into view to set default values
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const questionElement = entry.target;
        const questionIndex = Array.from(questionElement.parentElement?.children || []).indexOf(questionElement);
        const questionId = questionIndex + 1;
        
        // Set default values when questions 5 and 6 come into view
        if (questionId === 5 && !this.question5DefaultSet) {
          this.growthPercentage = 10;
          this.wecForm.patchValue({ question5_growth: 10 });
          this.calculateFill();
          this.question5DefaultSet = true;
          this.updateProgressCount();
        }
        
        if (questionId === 6 && !this.question6DefaultSet) {
          this.selectedDays = 3;
          this.wecForm.patchValue({ question6_days: 3 });
          this.updateProgress();
          this.question6DefaultSet = true;
          this.updateProgressCount();
        }
      }
    });
    
    // Check all visible questions, not just the ones in entries
    this.updateActiveTabBasedOnVisibleQuestions();
  }

  private updateActiveTabBasedOnVisibleQuestions() {
    const container = this.scrollContainer?.nativeElement;
    const containerRect = container?.getBoundingClientRect();
    const containerTop = containerRect?.top;
    const questions = container?.querySelectorAll('.form-question');
    
    let closestQuestion = null;
    let closestDistance = Infinity;
    let currentQuestionId = 1;
    
    // Check all questions to find which one is closest to the top
    for (let i = 0; i < questions?.length; i++) {
      const question = questions[i];
      const questionRect = question?.getBoundingClientRect();
      const questionTop = questionRect.top;
      const questionBottom = questionRect?.bottom;
      
      // Check if question is visible in the container
      const isVisible = questionBottom > containerTop && questionTop < containerRect?.bottom;
      
      if (isVisible) {
        const distanceFromTop = Math.abs(questionTop - containerTop);
        
        // Prioritize questions that are at or near the top
        if (questionTop >= containerTop - 50 && distanceFromTop < closestDistance) {
          closestDistance = distanceFromTop;
          closestQuestion = question;
          currentQuestionId = i + 1;
        }
        // If no question is above the container top, take the first visible one
        else if (closestQuestion === null && questionTop >= containerTop) {
          closestQuestion = question;
          currentQuestionId = i + 1;
          closestDistance = distanceFromTop;
        }
      }
    }
    
    // If still no question found (edge case), find the last question above the container
    if (!closestQuestion) {
      for (let i = questions?.length - 1; i >= 0; i--) {
        const question = questions[i];
        const questionRect = question?.getBoundingClientRect();
        const questionBottom = questionRect?.bottom;
        
        if (questionBottom <= containerTop + 100) {
          currentQuestionId = i + 1;
          break;
        }
      }
    }
    
    
    // Map question ID to tab ID based on the ranges
    let newActiveTab = 1;
    if (currentQuestionId >= 1 && currentQuestionId <= 5) {
      newActiveTab = 1; // Workplace Data
    } else if (currentQuestionId >= 6 && currentQuestionId <= 8) {
      newActiveTab = 2; // Workplace Policy
    } else if (currentQuestionId >= 9 && currentQuestionId <= 11) {
      newActiveTab = 3; // Workplace Technology
    } else if (currentQuestionId >= 12 && currentQuestionId <= 13) {
      newActiveTab = 4; // Sustainability & Accessibility
    }
    
    
    if (this.activeTab !== newActiveTab) {
      this.activeTab = newActiveTab;
      
      // Scroll tab into view on mobile
      if (this.isMobile) {
        this.scrollTabIntoView(newActiveTab);
      }
    }
  }

  selectTab(tabId: number) {
    this.activeTab = tabId;
    this.scrollToTabQuestions(tabId);
    
    // Also scroll tab into view on mobile when manually selected
    if (this.isMobile) {
      this.scrollTabIntoView(tabId);
    }
  }

  private scrollTabIntoView(tabId: number) {
    if (!this.tabContainer || !this.isMobile) return;
    
    const tabContainer = this.tabContainer.nativeElement;
    const tabItems = tabContainer.querySelectorAll('.tab-selection-item');
    
    if (tabItems?.length >= tabId) {
      const targetTab = tabItems[tabId - 1] as HTMLElement;
      if (targetTab) {
        // Calculate the position to scroll to
        const containerRect = tabContainer?.getBoundingClientRect();
        const targetRect = targetTab.getBoundingClientRect();
        const scrollLeft = tabContainer?.scrollLeft;
        
        // Calculate the position of the target tab relative to container
        const targetPosition = targetRect?.left - containerRect?.left + scrollLeft;
        const containerWidth = containerRect?.width;
        const targetWidth = targetRect?.width;
        
        // Center the tab in the container
        const scrollToPosition = targetPosition - (containerWidth / 2) + (targetWidth / 2);
        
        tabContainer?.scrollTo({
          left: scrollToPosition,
          behavior: 'smooth'
        });
        
      }
    }
  }

  private scrollToTabQuestions(tabId: number) {
    if (!this.scrollContainer) return;
    
    // Temporarily disable scroll detection
    this.isScrollingProgrammatically = true;
    
    // Map tab ID to the first question of that tab
    let targetQuestionId = 1;
    switch (tabId) {
      case 1: targetQuestionId = 1; break; // Workplace Data
      case 2: targetQuestionId = 6; break; // Workplace Policy
      case 3: targetQuestionId = 9; break; // Workplace Technology
      case 4: targetQuestionId = 12; break; // Sustainability & Accessibility
    }
    
    const container = this.scrollContainer?.nativeElement;
    const questions = container?.querySelectorAll('.form-question');
    
    if (questions?.length >= targetQuestionId) {
      const targetQuestion = questions[targetQuestionId - 1];
      if (targetQuestion) {
        targetQuestion.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
      }
    }
    
    // Re-enable scroll detection after animation completes
    setTimeout(() => {
      this.isScrollingProgrammatically = false;
    }, 1000);
  }
  
  goBack() {
    this.router.navigate(['/']);
  }

  getProgressArray(): number[] {
    return Array.from({ length: this.totalCount }, (_, i) => i);
  }
}
