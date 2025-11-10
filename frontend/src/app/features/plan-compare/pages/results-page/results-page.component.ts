import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ApiService } from '../../../../core/services/api.service';
import { ComparisonResponse, PlanComparisonResult } from '../../../../shared/models/comparison.model';
import { MatSnackBar } from '@angular/material/snack-bar';

/**
 * Results page component displaying plan comparison results.
 */
@Component({
  selector: 'app-results-page',
  templateUrl: './results-page.component.html',
  styleUrls: ['./results-page.component.scss']
})
export class ResultsPageComponent implements OnInit, OnDestroy {
  comparisonResponse: ComparisonResponse | null = null;
  isLoading = false;
  errorMessage: string | null = null;
  employerName: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.employerName = sessionStorage.getItem('employerName');
    this.loadComparison();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadComparison(): void {
    // Check if upload was completed
    const employerId = sessionStorage.getItem('employerId');
    const employerName = sessionStorage.getItem('employerName');
    
    if (!employerId || !employerName) {
      this.snackBar.open('Please upload utilization data first. Redirecting to upload page...', 'Close', {
        duration: 5000
      });
      // Redirect to upload page after a delay
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
      return;
    }

    // Check if plan selection was completed
    const comparisonDataStr = sessionStorage.getItem('comparisonData');
    if (!comparisonDataStr) {
      this.snackBar.open('Please select plans for comparison first. Redirecting to selection page...', 'Close', {
        duration: 5000
      });
      // Redirect to select page after a delay
      setTimeout(() => {
        window.location.href = '/select';
      }, 2000);
      return;
    }

    const comparisonData = JSON.parse(comparisonDataStr);
    
    // Get employer ID from session storage (set during upload)
    const employerIdNum = parseInt(employerId, 10);
    
    const request = {
      currentPlanId: comparisonData.currentPlanId,
      candidatePlanIds: comparisonData.candidatePlanIds,
      employerId: employerIdNum
    };

    this.isLoading = true;
    this.apiService.comparePlans(request)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.comparisonResponse = response;
          this.errorMessage = null;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading comparison:', error);
          this.isLoading = false;
          const errorMsg = error.error?.message || error.message || 'Failed to load comparison data. Please ensure you have uploaded utilization data.';
          this.errorMessage = errorMsg;
          this.snackBar.open(errorMsg, 'Close', {
            duration: 7000,
            panelClass: ['error-snackbar']
          });
        }
      });
  }

  trackByPlanId(index: number, plan: PlanComparisonResult): number {
    return plan.planId;
  }

  exportToCSV(): void {
    if (!this.comparisonResponse) return;

    let csv = 'Plan Name,Carrier,Plan Type,Annual Cost,Coverage %,Uncovered Drugs,PA Count,ST Count\n';
    
    // Add current plan
    const current = this.comparisonResponse.currentPlan;
    csv += `${current.planName},${current.carrier},${current.planType},${current.annualCost.toFixed(2)},${current.coveragePercentage.toFixed(1)}%,${current.uncoveredDrugCount},${current.priorAuthorizationCount},${current.stepTherapyCount}\n`;
    
    // Add candidate plans
    this.comparisonResponse.candidatePlans.forEach(plan => {
      csv += `${plan.planName},${plan.carrier},${plan.planType},${plan.annualCost.toFixed(2)},${plan.coveragePercentage.toFixed(1)}%,${plan.uncoveredDrugCount},${plan.priorAuthorizationCount},${plan.stepTherapyCount}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'plan-comparison.csv';
    link.click();
    window.URL.revokeObjectURL(url);
    
    this.snackBar.open('CSV exported successfully!', 'Close', {
      duration: 3000,
      panelClass: ['success-snackbar']
    });
  }
}
