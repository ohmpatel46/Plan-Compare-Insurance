package com.plancompare.repository;

import com.plancompare.model.Plan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Plan entities.
 */
@Repository
public interface PlanRepository extends JpaRepository<Plan, Long> {
    List<Plan> findByCarrier(String carrier);
    List<Plan> findByPlanType(String planType);
}

