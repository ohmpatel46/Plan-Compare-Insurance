export interface ComparisonRequest {
  currentPlanId: number;
  candidatePlanIds: number[];
  employerId: number;
}

export interface DrugCoverageDetail {
  drugName: string;
  quantity: number;
  members: number;
  cashPrice: number;
  annualCost: number;
  covered: boolean;
  tier?: number;
  copay?: number;
  coinsurance?: number;
  priorAuthorization: boolean;
  stepTherapy: boolean;
  planCost: number;
}

export interface PlanComparisonResult {
  planId: number;
  planName: string;
  carrier: string;
  planType: string;
  annualCost: number;
  coveragePercentage: number;
  uncoveredDrugCount: number;
  totalDrugCount: number;
  drugDetails: DrugCoverageDetail[];
  priorAuthorizationCount: number;
  stepTherapyCount: number;
}

export interface ComparisonResponse {
  currentPlan: PlanComparisonResult;
  candidatePlans: PlanComparisonResult[];
  bestValuePlanName: string;
  bestCoveragePlanName: string;
}

