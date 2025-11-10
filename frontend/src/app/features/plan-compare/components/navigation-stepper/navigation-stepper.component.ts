import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

/**
 * Navigation stepper component showing workflow progress.
 */
@Component({
  selector: 'app-navigation-stepper',
  templateUrl: './navigation-stepper.component.html',
  styleUrls: ['./navigation-stepper.component.scss']
})
export class NavigationStepperComponent implements OnInit {
  currentStep = 0;

  steps = [
    { label: 'Upload Data', route: '/', icon: 'cloud_upload' },
    { label: 'Select Plans', route: '/select', icon: 'compare_arrows' },
    { label: 'View Results', route: '/results', icon: 'analytics' }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Determine current step based on route
    this.updateCurrentStep(this.router.url);
    
    // Update step when route changes
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.updateCurrentStep(event.url);
      });
  }

  updateCurrentStep(url: string): void {
    if (url.includes('/results')) {
      this.currentStep = 2;
    } else if (url.includes('/select')) {
      this.currentStep = 1;
    } else {
      this.currentStep = 0;
    }
  }

  navigateToStep(stepIndex: number): void {
    // Allow navigation to any accessible step
    if (this.isStepAccessible(stepIndex) && this.steps[stepIndex]) {
      this.router.navigate([this.steps[stepIndex].route]);
    }
  }

  isStepCompleted(stepIndex: number): boolean {
    return stepIndex < this.currentStep;
  }

  isStepAccessible(stepIndex: number): boolean {
    // Can always access step 0 (upload)
    // Can access step 1 (select) if upload is completed
    // Can access step 2 (results) if select is completed
    if (stepIndex === 0) return true;
    if (stepIndex === 1) {
      const employerName = sessionStorage.getItem('employerName');
      return !!employerName; // Upload completed
    }
    if (stepIndex === 2) {
      const comparisonData = sessionStorage.getItem('comparisonData');
      return !!comparisonData; // Selection completed
    }
    return false;
  }
}

