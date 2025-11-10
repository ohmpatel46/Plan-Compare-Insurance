package com.plancompare.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * DTO representing the complete comparison response.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ComparisonResponse {
    private PlanComparisonResult currentPlan;
    private List<PlanComparisonResult> candidatePlans = new ArrayList<>();
    
    // Summary insights
    private String bestValuePlanName;
    private String bestCoveragePlanName;
}

