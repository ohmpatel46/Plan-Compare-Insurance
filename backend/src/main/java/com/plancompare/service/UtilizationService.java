package com.plancompare.service;

import com.plancompare.model.Employer;
import com.plancompare.model.EmployerUtilization;
import com.plancompare.repository.EmployerRepository;
import com.plancompare.repository.EmployerUtilizationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service for managing employer utilization data.
 */
@Service
@RequiredArgsConstructor
public class UtilizationService {
    
    private final EmployerRepository employerRepository;
    private final EmployerUtilizationRepository utilizationRepository;
    
    @Transactional
    public Employer createOrUpdateEmployer(String employerName) {
        return employerRepository.findByName(employerName)
                .orElseGet(() -> {
                    Employer employer = new Employer();
                    employer.setName(employerName);
                    return employerRepository.save(employer);
                });
    }
    
    @Transactional
    public void uploadUtilizationData(Long employerId, List<EmployerUtilization> utilizationRecords) {
        // Clear existing data for this employer
        utilizationRepository.deleteByEmployerId(employerId);
        
        // Set employer reference and compute annual cost
        Employer employer = employerRepository.findById(employerId)
                .orElseThrow(() -> new RuntimeException("Employer not found with id: " + employerId));
        
        for (EmployerUtilization record : utilizationRecords) {
            record.setEmployer(employer);
            record.setAnnualCost(record.getQuantity() * record.getCashPrice());
        }
        
        utilizationRepository.saveAll(utilizationRecords);
    }
    
    @Transactional(readOnly = true)
    public List<EmployerUtilization> getUtilizationByEmployerId(Long employerId) {
        return utilizationRepository.findByEmployerId(employerId);
    }
}

