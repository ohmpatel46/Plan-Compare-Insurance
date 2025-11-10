package com.plancompare.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * DTO representing comparison results for a single plan.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlanComparisonResult {
    private Long planId;
    private String planName;
    private String carrier;
    private String planType;
    
    // Summary metrics
    private Double annualCost;
    private Double coveragePercentage;
    private Integer uncoveredDrugCount;
    private Integer totalDrugCount;
    
    // Detailed breakdown
    private List<DrugCoverageDetail> drugDetails = new ArrayList<>();
    
    // Flags summary
    private Integer priorAuthorizationCount;
    private Integer stepTherapyCount;
}

