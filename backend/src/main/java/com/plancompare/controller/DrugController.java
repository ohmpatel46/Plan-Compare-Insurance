package com.plancompare.controller;

import com.plancompare.model.Drug;
import com.plancompare.service.DrugService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for drug management.
 */
@RestController
@RequestMapping("/api/drugs")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class DrugController {
    
    private final DrugService drugService;
    
    @GetMapping
    public ResponseEntity<List<Drug>> getAllDrugs() {
        return ResponseEntity.ok(drugService.getAllDrugs());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Drug> getDrugById(@PathVariable Long id) {
        return ResponseEntity.ok(drugService.getDrugById(id));
    }
}

