import { Component, Input } from '@angular/core';
import { PlanComparisonResult } from '../../../../shared/models/comparison.model';

/**
 * Drug details component with expandable panel showing drug-level breakdown.
 */
@Component({
  selector: 'app-drug-details',
  templateUrl: './drug-details.component.html',
  styleUrls: ['./drug-details.component.scss']
})
export class DrugDetailsComponent {
  @Input() plan!: PlanComparisonResult;

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  }

  getCoverageStatus(detail: any): string {
    if (!detail.covered) return 'Not Covered';
    if (detail.priorAuthorization) return 'PA Required';
    if (detail.stepTherapy) return 'ST Required';
    return 'Covered';
  }
}

