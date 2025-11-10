package com.plancompare.service;

import com.plancompare.model.Drug;
import com.plancompare.repository.DrugRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service for managing drugs.
 */
@Service
@RequiredArgsConstructor
public class DrugService {
    
    private final DrugRepository drugRepository;
    
    @Transactional(readOnly = true)
    public List<Drug> getAllDrugs() {
        return drugRepository.findAll();
    }
    
    @Transactional(readOnly = true)
    public Drug getDrugById(Long id) {
        return drugRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Drug not found with id: " + id));
    }
}

