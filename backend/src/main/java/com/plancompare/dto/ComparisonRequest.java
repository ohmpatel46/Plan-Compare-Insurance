package com.plancompare.dto;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * DTO for plan comparison request.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ComparisonRequest {
    @NotNull(message = "Current plan ID is required")
    private Long currentPlanId;
    
    @NotNull(message = "Candidate plan IDs are required")
    private List<Long> candidatePlanIds;
    
    @NotNull(message = "Employer ID is required")
    private Long employerId;
}

