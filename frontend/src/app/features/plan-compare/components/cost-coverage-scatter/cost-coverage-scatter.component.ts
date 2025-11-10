import { Component, Input, OnInit, OnChanges, SimpleChanges, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { Chart, ChartConfiguration, ChartData, registerables } from 'chart.js';
import { ComparisonResponse, PlanComparisonResult } from '../../../../shared/models/comparison.model';

// Register Chart.js components
Chart.register(...registerables);

/**
 * Cost Per Member Per Month (PMPM) Bar Chart Component
 * Displays a bar chart showing PMPM for each plan
 */
@Component({
  selector: 'app-cost-coverage-scatter',
  templateUrl: './cost-coverage-scatter.component.html',
  styleUrls: ['./cost-coverage-scatter.component.scss']
})
export class CostCoverageScatterComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {
  @Input() comparisonResponse: ComparisonResponse | null = null;
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  private chart: Chart<'bar'> | null = null;

  ngOnInit(): void {
    // Chart will be created in ngAfterViewInit
  }

  ngAfterViewInit(): void {
    // Use setTimeout to ensure canvas is fully rendered
    setTimeout(() => {
      if (this.comparisonResponse && this.chartCanvas) {
        this.createChart();
      }
    }, 0);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['comparisonResponse'] && this.chartCanvas) {
      if (this.chart) {
        this.updateChart();
      } else {
        // Chart not created yet, create it
        setTimeout(() => {
          if (this.comparisonResponse && this.chartCanvas) {
            this.createChart();
          }
        }, 0);
      }
    }
  }

  createChart(): void {
    if (!this.chartCanvas || !this.comparisonResponse) {
      return;
    }

    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) {
      return;
    }

    const data = this.prepareChartData();
    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Cost Per Member Per Month (PMPM)',
            font: {
              size: 16,
              weight: 'bold'
            },
            color: '#c62828'
          },
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: (context) => {
                const value = context.parsed.y ?? 0;
                const planName = data.labels?.[context.dataIndex] || '';
                return `${planName}: $${value.toFixed(2)} PMPM`;
              }
            }
          }
        },
        scales: {
          y: {
            title: {
              display: true,
              text: 'Cost Per Member Per Month ($)',
              font: {
                size: 14,
                weight: 'bold'
              }
            },
            beginAtZero: true,
            grid: {
              color: 'rgba(0,0,0,0.1)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    };

    this.chart = new Chart(ctx, config);
  }

  updateChart(): void {
    if (!this.chart || !this.comparisonResponse) {
      return;
    }

    const data = this.prepareChartData();
    this.chart.data = data;
    this.chart.update();
  }

  private prepareChartData(): ChartData<'bar'> {
    if (!this.comparisonResponse) {
      return { labels: [], datasets: [] };
    }

    const allPlans = [
      this.comparisonResponse.currentPlan,
      ...this.comparisonResponse.candidatePlans
    ];

    // Calculate total members (use max members from drug details as representative)
    const getTotalMembers = (plan: PlanComparisonResult): number => {
      if (plan.drugDetails.length === 0) return 1;
      // Use maximum members as representative of total member count
      return Math.max(...plan.drugDetails.map(d => d.members), 1);
    };

    // Calculate PMPM for each plan: annualCost / (members * 12)
    const labels = allPlans.map(plan => {
      // Truncate long plan names for display
      return plan.planName.length > 25 
        ? plan.planName.substring(0, 22) + '...' 
        : plan.planName;
    });

    const pmpmValues = allPlans.map(plan => {
      const totalMembers = getTotalMembers(plan);
      return plan.annualCost / (totalMembers * 12);
    });

    // Color coding: current plan (red), best value (green), others (blue)
    const backgroundColors = allPlans.map((plan, index) => {
      if (index === 0) {
        // Current plan
        return 'rgba(198, 40, 40, 0.8)';
      } else if (plan.planName === this.comparisonResponse!.bestValuePlanName) {
        // Best value plan
        return 'rgba(76, 175, 80, 0.8)';
      } else {
        // Other candidate plans
        return 'rgba(33, 150, 243, 0.8)';
      }
    });

    const borderColors = allPlans.map((plan, index) => {
      if (index === 0) {
        return 'rgba(198, 40, 40, 1)';
      } else if (plan.planName === this.comparisonResponse!.bestValuePlanName) {
        return 'rgba(76, 175, 80, 1)';
      } else {
        return 'rgba(33, 150, 243, 1)';
      }
    });

    return {
      labels: labels,
      datasets: [{
        label: 'Cost Per Member Per Month ($)',
        data: pmpmValues,
        backgroundColor: backgroundColors,
        borderColor: borderColors,
        borderWidth: 2
      }]
    };
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
      this.chart = null;
    }
  }
}

