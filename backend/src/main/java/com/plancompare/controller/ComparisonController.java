package com.plancompare.controller;

import com.plancompare.dto.ComparisonRequest;
import com.plancompare.dto.ComparisonResponse;
import com.plancompare.service.ComparisonService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for plan comparison operations.
 */
@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class ComparisonController {
    
    private final ComparisonService comparisonService;
    
    @PostMapping("/compare")
    public ResponseEntity<ComparisonResponse> comparePlans(@Valid @RequestBody ComparisonRequest request) {
        return ResponseEntity.ok(comparisonService.comparePlans(request));
    }
}

