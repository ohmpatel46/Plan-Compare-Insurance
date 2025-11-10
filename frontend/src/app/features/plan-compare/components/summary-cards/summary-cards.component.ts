import { Component, Input } from '@angular/core';
import { ComparisonResponse } from '../../../../shared/models/comparison.model';

/**
 * Summary cards component displaying key insights from comparison.
 */
@Component({
  selector: 'app-summary-cards',
  templateUrl: './summary-cards.component.html',
  styleUrls: ['./summary-cards.component.scss']
})
export class SummaryCardsComponent {
  @Input() comparisonResponse!: ComparisonResponse;

  get bestValuePlan() {
    return this.comparisonResponse.candidatePlans.reduce((best, current) => 
      current.annualCost < best.annualCost ? current : best
    );
  }

  get bestCoveragePlan() {
    return this.comparisonResponse.candidatePlans.reduce((best, current) => 
      current.coveragePercentage > best.coveragePercentage ? current : best
    );
  }

  get savingsVsCurrent() {
    const currentCost = this.comparisonResponse.currentPlan.annualCost;
    const bestCost = this.bestValuePlan.annualCost;
    return currentCost - bestCost;
  }
}

