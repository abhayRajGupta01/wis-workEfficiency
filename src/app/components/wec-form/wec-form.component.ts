import { Component, ViewChild, ElementRef, AfterViewInit, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface QuestionChild {
  id: number;
  description: string;
  title?: string;
}

@Component({
  selector: 'app-wec-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './wec-form.component.html',
  styleUrl: './wec-form.component.scss'
})
export class WecFormComponent implements AfterViewInit, OnDestroy, OnInit {

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  @ViewChild('tabContainer') tabContainer!: ElementRef;

  isMobile = false;

  activeTab = 1;
  count = 4;
  totalCount = 13;
  
  private isScrollingProgrammatically = false;
  private intersectionObserver!: IntersectionObserver;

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
      question: "What's your total office space?",
      description: "",
      required: true
    },
    {
      id: 3,
      question: "How does your workspace setup typically function over the course of a week?",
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
      question: "How do employees navigate in-office days for collaboration?",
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
  growthPercentage: number = 0;
  fillPercent: number = 0; // default (0% at middle, between -50 and 100)

  // add near other properties
  selectedDays: number = 1;          // default selected day
  daysFill: number = 0;            // initial fill % (1->0% ... 5->100%)
  
  
  constructor(private router: Router) {
    this.isMobile = window.innerWidth < 768;
  }
  
  ngOnInit(): void {
    this.calculateFill();
    this.updateProgress();
  }


  // add this method to the class
  updateProgress(event?: Event) {
    // get numeric value (either from event or model)
    const value = event && (event.target as HTMLInputElement).value
      ? Number((event.target as HTMLInputElement).value)
      : this.selectedDays;

    // clamp to range just in case
    const min = 1;
    const max = 5;
    const v = Math.min(max, Math.max(min, Number(value)));
    this.selectedDays = v;

    // compute fill: map 1..5 => 0..100
    this.daysFill = ((this.selectedDays - min) / (max - min)) * 100;
  }

  updateSliderFill(event: Event) {
    this.calculateFill();
  }

  private calculateFill() {
    // Map range -50 → 100 to 0 → 100%
    this.fillPercent = ((this.growthPercentage + 50) / 150) * 100;
  }

  ngAfterViewInit() {
    this.setupIntersectionObserver();
  }

  ngOnDestroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
  }

  private setupIntersectionObserver() {
    if (this.scrollContainer) {
      console.log('Setting up intersection observer on container:', this.scrollContainer.nativeElement);
      
      // Create intersection observer with the container as root
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          this.handleIntersectionChanges(entries);
        },
        {
          root: this.scrollContainer.nativeElement,
          rootMargin: '0px 0px -90% 0px', // Only trigger when element is in top 10% of container
          threshold: 0.1
        }
      );
      
      // Observe all question elements
      const questions = this.scrollContainer.nativeElement.querySelectorAll('.form-question');
      questions.forEach((question: Element) => {
        this.intersectionObserver.observe(question);
      });
      
      console.log('Intersection observer set up for', questions.length, 'questions');
    } else {
      console.error('Scroll container not found!');
    }
  }

  private handleIntersectionChanges(entries: IntersectionObserverEntry[]) {
    if (this.isScrollingProgrammatically) return;
    
    // Check all visible questions, not just the ones in entries
    this.updateActiveTabBasedOnVisibleQuestions();
  }

  private updateActiveTabBasedOnVisibleQuestions() {
    const container = this.scrollContainer.nativeElement;
    const containerRect = container.getBoundingClientRect();
    const containerTop = containerRect.top;
    const questions = container.querySelectorAll('.form-question');
    
    let closestQuestion = null;
    let closestDistance = Infinity;
    let currentQuestionId = 1;
    
    // Check all questions to find which one is closest to the top
    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      const questionRect = question.getBoundingClientRect();
      const questionTop = questionRect.top;
      const questionBottom = questionRect.bottom;
      
      // Check if question is visible in the container
      const isVisible = questionBottom > containerTop && questionTop < containerRect.bottom;
      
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
      for (let i = questions.length - 1; i >= 0; i--) {
        const question = questions[i];
        const questionRect = question.getBoundingClientRect();
        const questionBottom = questionRect.bottom;
        
        if (questionBottom <= containerTop + 100) {
          currentQuestionId = i + 1;
          break;
        }
      }
    }
    
    console.log('Current question detected:', currentQuestionId, 'distance from top:', closestDistance);
    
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
    
    console.log('Mapping question', currentQuestionId, 'to tab', newActiveTab);
    
    if (this.activeTab !== newActiveTab) {
      console.log('Changing active tab from', this.activeTab, 'to', newActiveTab);
      this.activeTab = newActiveTab;
      
      // Scroll tab into view on mobile
      if (this.isMobile) {
        this.scrollTabIntoView(newActiveTab);
      }
    }
  }


onGrowthChange(event: any) {
  // Ensure input is within range
  if(!this.growthPercentage) {
    this.growthPercentage = 0;
  }
  if (this.growthPercentage > 100) this.growthPercentage = 100;
  if (this.growthPercentage < -50) this.growthPercentage = -50;
  this.calculateFill();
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
    
    if (tabItems.length >= tabId) {
      const targetTab = tabItems[tabId - 1] as HTMLElement;
      if (targetTab) {
        // Calculate the position to scroll to
        const containerRect = tabContainer.getBoundingClientRect();
        const targetRect = targetTab.getBoundingClientRect();
        const scrollLeft = tabContainer.scrollLeft;
        
        // Calculate the position of the target tab relative to container
        const targetPosition = targetRect.left - containerRect.left + scrollLeft;
        const containerWidth = containerRect.width;
        const targetWidth = targetRect.width;
        
        // Center the tab in the container
        const scrollToPosition = targetPosition - (containerWidth / 2) + (targetWidth / 2);
        
        tabContainer.scrollTo({
          left: scrollToPosition,
          behavior: 'smooth'
        });
        
        console.log('Scrolling tab', tabId, 'into view on mobile');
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
    
    const container = this.scrollContainer.nativeElement;
    const questions = container.querySelectorAll('.form-question');
    
    if (questions.length >= targetQuestionId) {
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
