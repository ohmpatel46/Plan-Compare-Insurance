import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil, debounceTime, switchMap } from 'rxjs';
import { ApiService } from '../../../../core/services/api.service';
import { Plan } from '../../../../shared/models/plan.model';
import { MatSnackBar } from '@angular/material/snack-bar';

/**
 * Plan selection page component.
 * Allows user to select current plan and candidate plans for comparison.
 */
@Component({
  selector: 'app-select-page',
  templateUrl: './select-page.component.html',
  styleUrls: ['./select-page.component.scss']
})
export class SelectPageComponent implements OnInit, OnDestroy {
  selectForm: FormGroup;
  plans: Plan[] = [];
  isLoading = false;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.selectForm = this.fb.group({
      currentPlanId: [null, [Validators.required]],
      candidatePlanIds: [[], [Validators.required, this.minLengthValidator(1)]]
    });
  }

  ngOnInit(): void {
    this.loadPlans();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Custom validator for minimum array length
   */
  minLengthValidator(minLength: number) {
    return (control: any) => {
      const value = control.value;
      if (!value || value.length < minLength) {
        return { minLength: { required: minLength, actual: value?.length || 0 } };
      }
      return null;
    };
  }

  loadPlans(): void {
    this.isLoading = true;
    this.apiService.getPlans()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (plans) => {
          this.plans = plans;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading plans:', error);
          this.isLoading = false;
        }
      });
  }

  onCompare(): void {
    if (this.selectForm.valid) {
      const currentPlanId = this.selectForm.get('currentPlanId')?.value;
      const candidatePlanIds = this.selectForm.get('candidatePlanIds')?.value;
      
      // Prevent selecting current plan as candidate
      if (candidatePlanIds.includes(currentPlanId)) {
        this.snackBar.open('Current plan cannot be selected as a candidate', 'Close', {
          duration: 3000
        });
        return;
      }

      // Store selection in session storage
      const employerName = sessionStorage.getItem('employerName') || 'Default Employer';
      const comparisonData = {
        currentPlanId,
        candidatePlanIds,
        employerName
      };
      sessionStorage.setItem('comparisonData', JSON.stringify(comparisonData));
      
      this.router.navigate(['/results']);
    }
  }

  getPlanDisplayName(plan: Plan): string {
    return `${plan.name} (${plan.carrier} - ${plan.planType})`;
  }

  getPlanNameById(planId: number): string {
    const plan = this.plans.find(p => p.id === planId);
    return plan ? this.getPlanDisplayName(plan) : '';
  }

  removeCandidate(planId: number): void {
    const currentIds = this.selectForm.get('candidatePlanIds')?.value || [];
    const updatedIds = currentIds.filter((id: number) => id !== planId);
    this.selectForm.patchValue({ candidatePlanIds: updatedIds });
  }
}

