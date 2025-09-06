import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-loader',
  imports: [],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent implements OnInit, OnDestroy {
  currentItemIndex = 0;
  currentItem: any = null;
  private intervalId: any;
  private isDestroyed = false;
  
  // Animation states
  isTransitioning = false;
  animationClass = '';

  loaderItems = [
    {
      id: 1,
      assetURL: 'assets/loaderIcons/loader-1.svg',
      title: 'Just a sec, diving into your answers...',
      description: 'Analyzing your workplace data and generating personalized insights'
    },
    {
      id: 2,
      assetURL: 'assets/loaderIcons/loader-2.svg',
      title: 'Let me see how you stack up against similar teams...',
      description: 'Analyzing your workplace data and generating personalized insights'
    },
    {
      id: 3,
      assetURL: 'assets/loaderIcons/loader-3.svg',
      title: "I'm crunching those desk-to-employee numbers now...",
      description: 'Analyzing your workplace data and generating personalized insights'
    },
    {
      id: 4,
      assetURL: 'assets/loaderIcons/loader-4.svg',
      title: 'Give me a moment - pulling in peer insights...',
      description: 'Analyzing your workplace data and generating personalized insights'
    }
  ];

  ngOnInit() {
    this.startLoader();
  }

  ngOnDestroy() {
    this.isDestroyed = true;
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private startLoader() {
    // Set initial item
    this.currentItem = this.loaderItems[0];
    this.animationClass = 'fade-in';
    
    // Start the interval for cycling through items
    this.intervalId = setInterval(() => {
      if (this.isDestroyed) {
        return;
      }
      
      this.transitionToNextItem();
    }, 5000); // 1.5 seconds delay
  }

  private transitionToNextItem() {
    // Start exit animation
    this.isTransitioning = true;
    this.animationClass = 'fade-out-slide';
    
    // After exit animation completes, change item and start enter animation
    setTimeout(() => {
      if (this.isDestroyed) return;
      
      this.currentItemIndex = (this.currentItemIndex + 1) % this.loaderItems.length;
      this.currentItem = this.loaderItems[this.currentItemIndex];
      
      // Choose different entrance animations based on item index
      const entranceAnimations = ['fade-in-slide', 'fade-in-scale', 'fade-in-rotate', 'fade-in-bounce'];
      this.animationClass = entranceAnimations[this.currentItemIndex % entranceAnimations.length];
      
      this.isTransitioning = false;
    }, 400); // Duration of exit animation
  }
}
