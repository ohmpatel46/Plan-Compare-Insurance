package com.plancompare.service;

import com.plancompare.model.Plan;
import com.plancompare.repository.PlanRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service for managing plans.
 */
@Service
@RequiredArgsConstructor
public class PlanService {
    
    private final PlanRepository planRepository;
    
    @Transactional(readOnly = true)
    public List<Plan> getAllPlans() {
        return planRepository.findAll();
    }
    
    @Transactional(readOnly = true)
    public Plan getPlanById(Long id) {
        return planRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Plan not found with id: " + id));
    }
}

