import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { ComparisonResponse, PlanComparisonResult, DrugCoverageDetail } from '../../../../shared/models/comparison.model';

/**
 * Drug vs Providers Heatmap Component
 * Displays a heatmap showing coverage status for each drug across all plans
 */
@Component({
  selector: 'app-drug-heatmap',
  templateUrl: './drug-heatmap.component.html',
  styleUrls: ['./drug-heatmap.component.scss']
})
export class DrugHeatmapComponent implements OnInit, OnChanges {
  @Input() comparisonResponse: ComparisonResponse | null = null;

  // All unique drugs across all plans
  allDrugs: string[] = [];
  
  // All plans (current + candidates)
  allPlans: PlanComparisonResult[] = [];
  
  // Map: drugName -> planId -> coverage status
  coverageMap: Map<string, Map<number, DrugCoverageDetail>> = new Map();

  ngOnInit(): void {
    this.processData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['comparisonResponse'] && !changes['comparisonResponse'].firstChange) {
      this.processData();
    }
  }

  processData(): void {
    if (!this.comparisonResponse) {
      return;
    }

    // Collect all plans
    this.allPlans = [
      this.comparisonResponse.currentPlan,
      ...this.comparisonResponse.candidatePlans
    ];

    // Collect all unique drugs
    const drugSet = new Set<string>();
    this.allPlans.forEach(plan => {
      plan.drugDetails.forEach(detail => {
        drugSet.add(detail.drugName);
      });
    });
    this.allDrugs = Array.from(drugSet).sort();

    // Build coverage map
    this.coverageMap.clear();
    this.allDrugs.forEach(drugName => {
      const planMap = new Map<number, DrugCoverageDetail>();
      this.allPlans.forEach(plan => {
        const detail = plan.drugDetails.find(d => d.drugName === drugName);
        if (detail) {
          planMap.set(plan.planId, detail);
        }
      });
      this.coverageMap.set(drugName, planMap);
    });
  }

  getCoverageStatus(drugName: string, planId: number): DrugCoverageDetail | null {
    const planMap = this.coverageMap.get(drugName);
    return planMap?.get(planId) || null;
  }

  getCellClass(detail: DrugCoverageDetail | null): string {
    if (!detail) return 'cell-unknown';
    if (!detail.covered) return 'cell-not-covered';
    if (detail.priorAuthorization || detail.stepTherapy) return 'cell-restricted';
    return 'cell-covered';
  }

  getCellTooltip(detail: DrugCoverageDetail | null, planName: string, drugName: string): string {
    if (!detail) {
      return `${drugName} - ${planName}: No data`;
    }
    
    let tooltip = `${drugName} - ${planName}\n`;
    tooltip += `Covered: ${detail.covered ? 'Yes' : 'No'}\n`;
    
    if (detail.covered) {
      tooltip += `Tier: ${detail.tier}\n`;
      if (detail.copay) {
        tooltip += `Copay: $${detail.copay.toFixed(2)}\n`;
      }
      if (detail.coinsurance) {
        tooltip += `Coinsurance: ${(detail.coinsurance * 100).toFixed(0)}%\n`;
      }
      if (detail.priorAuthorization) {
        tooltip += `Prior Authorization: Required\n`;
      }
      if (detail.stepTherapy) {
        tooltip += `Step Therapy: Required\n`;
      }
    } else {
      tooltip += `Cost: $${detail.annualCost.toFixed(2)} (not covered)`;
    }
    
    return tooltip;
  }
}

