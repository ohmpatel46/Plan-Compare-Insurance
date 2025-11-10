import { Component, Input } from '@angular/core';
import { PlanComparisonResult } from '../../../../shared/models/comparison.model';

/**
 * Results table component displaying comparison data in a Material table.
 * Uses trackBy for performance optimization.
 */
@Component({
  selector: 'app-results-table',
  templateUrl: './results-table.component.html',
  styleUrls: ['./results-table.component.scss']
})
export class ResultsTableComponent {
  @Input() currentPlan!: PlanComparisonResult;
  @Input() candidatePlans!: PlanComparisonResult[];

  displayedColumns: string[] = ['planName', 'carrier', 'planType', 'annualCost', 'coveragePercentage', 'uncoveredCount', 'actions'];

  get allPlans(): PlanComparisonResult[] {
    return [this.currentPlan, ...this.candidatePlans];
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  }

  formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`;
  }
}

