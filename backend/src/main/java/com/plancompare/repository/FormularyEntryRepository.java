package com.plancompare.repository;

import com.plancompare.model.FormularyEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for FormularyEntry entities.
 */
@Repository
public interface FormularyEntryRepository extends JpaRepository<FormularyEntry, Long> {
    List<FormularyEntry> findByPlanId(Long planId);
    
    @Query("SELECT fe FROM FormularyEntry fe WHERE fe.plan.id = :planId AND fe.drug.name = :drugName")
    Optional<FormularyEntry> findByPlanIdAndDrugName(@Param("planId") Long planId, @Param("drugName") String drugName);
    
    List<FormularyEntry> findByDrugName(String drugName);
}

