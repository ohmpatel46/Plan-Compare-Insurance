package com.plancompare.repository;

import com.plancompare.model.EmployerUtilization;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for EmployerUtilization entities.
 */
@Repository
public interface EmployerUtilizationRepository extends JpaRepository<EmployerUtilization, Long> {
    List<EmployerUtilization> findByEmployerId(Long employerId);
    void deleteByEmployerId(Long employerId);
}

