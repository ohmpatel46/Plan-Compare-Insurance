package com.plancompare.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO representing coverage details for a specific drug in a plan.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DrugCoverageDetail {
    private String drugName;
    private Integer quantity;
    private Integer members;
    private Double cashPrice;
    private Double annualCost;
    
    // Coverage info
    private Boolean covered;
    private Integer tier;
    private Double copay;
    private Double coinsurance;
    private Boolean priorAuthorization;
    private Boolean stepTherapy;
    
    // Computed cost for this drug under this plan
    private Double planCost;
}

