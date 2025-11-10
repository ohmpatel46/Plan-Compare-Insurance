package com.plancompare.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents a single drug utilization record for an employer.
 * Data typically comes from CSV uploads with columns: DrugName, Qty, Members, CashPrice.
 */
@Entity
@Table(name = "employer_utilization")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class EmployerUtilization {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    // Ignored in JSON to prevent circular reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employer_id", nullable = false)
    @JsonIgnore
    private Employer employer;
    
    @Column(nullable = false)
    private String drugName; // Drug name from CSV
    
    @Column(nullable = false)
    private Integer quantity; // Qty from CSV
    
    @Column(nullable = false)
    private Integer members; // Number of members using this drug
    
    @Column(nullable = false)
    private Double cashPrice; // Cash price per unit
    
    // Computed annual cost (quantity * cashPrice)
    @Column(name = "annual_cost")
    private Double annualCost;
}

