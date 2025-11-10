package com.plancompare.service;

import com.plancompare.dto.*;
import com.plancompare.model.*;
import com.plancompare.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * Service for comparing plans based on employer utilization data.
 */
@Service
@RequiredArgsConstructor
public class ComparisonService {
    
    private final PlanRepository planRepository;
    private final EmployerUtilizationRepository utilizationRepository;
    private final FormularyEntryRepository formularyRepository;
    private final DrugRepository drugRepository;
    
    @Transactional(readOnly = true)
    public ComparisonResponse comparePlans(ComparisonRequest request) {
        // Get current plan
        Plan currentPlan = planRepository.findById(request.getCurrentPlanId())
                .orElseThrow(() -> new RuntimeException("Current plan not found"));
        PlanComparisonResult currentResult = computePlanComparison(currentPlan, request.getEmployerId());
        
        // Get candidate plans
        List<PlanComparisonResult> candidateResults = new ArrayList<>();
        for (Long planId : request.getCandidatePlanIds()) {
            Plan plan = planRepository.findById(planId)
                    .orElseThrow(() -> new RuntimeException("Plan not found with id: " + planId));
            candidateResults.add(computePlanComparison(plan, request.getEmployerId()));
        }
        
        // Find best value and coverage plans
        String bestValuePlan = candidateResults.stream()
                .min((a, b) -> Double.compare(a.getAnnualCost(), b.getAnnualCost()))
                .map(PlanComparisonResult::getPlanName)
                .orElse("N/A");
        
        String bestCoveragePlan = candidateResults.stream()
                .max((a, b) -> Double.compare(a.getCoveragePercentage(), b.getCoveragePercentage()))
                .map(PlanComparisonResult::getPlanName)
                .orElse("N/A");
        
        ComparisonResponse response = new ComparisonResponse();
        response.setCurrentPlan(currentResult);
        response.setCandidatePlans(candidateResults);
        response.setBestValuePlanName(bestValuePlan);
        response.setBestCoveragePlanName(bestCoveragePlan);
        
        return response;
    }
    
    /**
     * Computes comparison metrics for a single plan against employer utilization.
     */
    private PlanComparisonResult computePlanComparison(Plan plan, Long employerId) {
        List<EmployerUtilization> utilization = utilizationRepository.findByEmployerId(employerId);
        
        // Validate that utilization data exists
        if (utilization == null || utilization.isEmpty()) {
            throw new RuntimeException("No utilization data found for employer ID: " + employerId + ". Please upload utilization data first.");
        }
        
        PlanComparisonResult result = new PlanComparisonResult();
        result.setPlanId(plan.getId());
        result.setPlanName(plan.getName());
        result.setCarrier(plan.getCarrier());
        result.setPlanType(plan.getPlanType());
        result.setTotalDrugCount(utilization.size());
        
        double totalAnnualCost = 0.0;
        int coveredCount = 0;
        int uncoveredCount = 0;
        int paCount = 0;
        int stCount = 0;
        
        List<DrugCoverageDetail> drugDetails = new ArrayList<>();
        
        for (EmployerUtilization util : utilization) {
            DrugCoverageDetail detail = new DrugCoverageDetail();
            detail.setDrugName(util.getDrugName());
            detail.setQuantity(util.getQuantity());
            detail.setMembers(util.getMembers());
            detail.setCashPrice(util.getCashPrice());
            detail.setAnnualCost(util.getAnnualCost());
            
            // Try to find formulary entry for this drug
            Optional<FormularyEntry> formularyOpt = formularyRepository.findByPlanIdAndDrugName(plan.getId(), util.getDrugName());
            
            if (formularyOpt.isPresent()) {
                FormularyEntry entry = formularyOpt.get();
                detail.setCovered(entry.getCovered());
                detail.setTier(entry.getTier());
                detail.setCopay(entry.getCopay());
                detail.setCoinsurance(entry.getCoinsurance());
                detail.setPriorAuthorization(entry.getPriorAuthorization());
                detail.setStepTherapy(entry.getStepTherapy());
                
                if (entry.getCovered()) {
                    coveredCount++;
                    // Calculate plan cost: copay-based or coinsurance-based
                    double planCost = 0.0;
                    if (entry.getCopay() != null) {
                        planCost = entry.getCopay() * util.getQuantity();
                    } else if (entry.getCoinsurance() != null) {
                        planCost = util.getAnnualCost() * entry.getCoinsurance();
                    } else {
                        // Default: assume full coverage (0 cost to member)
                        planCost = 0.0;
                    }
                    detail.setPlanCost(planCost);
                    totalAnnualCost += planCost;
                    
                    if (entry.getPriorAuthorization()) paCount++;
                    if (entry.getStepTherapy()) stCount++;
                } else {
                    uncoveredCount++;
                    detail.setPlanCost(util.getAnnualCost()); // Full cash price if not covered
                    totalAnnualCost += util.getAnnualCost();
                }
            } else {
                // Drug not in formulary - not covered
                uncoveredCount++;
                detail.setCovered(false);
                detail.setPlanCost(util.getAnnualCost()); // Full cash price
                totalAnnualCost += util.getAnnualCost();
            }
            
            drugDetails.add(detail);
        }
        
        result.setAnnualCost(totalAnnualCost);
        result.setUncoveredDrugCount(uncoveredCount);
        result.setCoveragePercentage(utilization.isEmpty() ? 0.0 : (coveredCount * 100.0 / utilization.size()));
        result.setDrugDetails(drugDetails);
        result.setPriorAuthorizationCount(paCount);
        result.setStepTherapyCount(stCount);
        
        return result;
    }
}

