package com.plancompare.controller;

import com.plancompare.dto.UploadResponse;
import com.plancompare.model.Employer;
import com.plancompare.model.EmployerUtilization;
import com.plancompare.service.UtilizationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * REST controller for utilization data upload and management.
 */
@RestController
@RequestMapping("/api/utilization")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class UtilizationController {
    
    private final UtilizationService utilizationService;
    
    @PostMapping("/upload")
    public ResponseEntity<UploadResponse> uploadUtilization(
            @RequestParam("file") MultipartFile file,
            @RequestParam("employerName") String employerName) {
        try {
            // Parse CSV file
            List<EmployerUtilization> records = parseCSV(file);
            
            // Create or get employer
            Employer employer = utilizationService.createOrUpdateEmployer(employerName);
            
            // Upload utilization data
            utilizationService.uploadUtilizationData(employer.getId(), records);
            
            UploadResponse response = new UploadResponse();
            response.setEmployerId(employer.getId());
            response.setMessage("Utilization data uploaded successfully");
            response.setRecordCount(records.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            UploadResponse errorResponse = new UploadResponse();
            errorResponse.setEmployerId(null);
            errorResponse.setMessage("Error uploading file: " + e.getMessage());
            errorResponse.setRecordCount(0);
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
    
    @GetMapping("/employer/{employerId}")
    public ResponseEntity<List<EmployerUtilization>> getUtilization(@PathVariable Long employerId) {
        return ResponseEntity.ok(utilizationService.getUtilizationByEmployerId(employerId));
    }
    
    /**
     * Parses CSV file with columns: DrugName, Qty, Members, CashPrice
     */
    private List<EmployerUtilization> parseCSV(MultipartFile file) throws Exception {
        List<EmployerUtilization> records = new ArrayList<>();
        
        try (BufferedReader reader = new BufferedReader(
                new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8))) {
            
            String line = reader.readLine(); // Skip header
            if (line == null) {
                throw new IllegalArgumentException("CSV file is empty");
            }
            
            while ((line = reader.readLine()) != null) {
                String[] values = line.split(",");
                if (values.length >= 4) {
                    EmployerUtilization record = new EmployerUtilization();
                    record.setDrugName(values[0].trim());
                    record.setQuantity(Integer.parseInt(values[1].trim()));
                    record.setMembers(Integer.parseInt(values[2].trim()));
                    record.setCashPrice(Double.parseDouble(values[3].trim()));
                    record.setAnnualCost(record.getQuantity() * record.getCashPrice());
                    records.add(record);
                }
            }
        }
        
        return records;
    }
}

