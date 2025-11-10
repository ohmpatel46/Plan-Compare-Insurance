package com.plancompare.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * Represents a health insurance plan with formulary coverage.
 */
@Entity
@Table(name = "plans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Plan {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String name;
    
    @Column(nullable = false)
    private String carrier; // e.g., "BlueCross", "Aetna"
    
    @Column(nullable = false)
    private String planType; // e.g., "HMO", "PPO", "HDHP"
    
    private String description;
    
    // One-to-many relationship with formulary entries
    // Ignored in JSON to prevent circular reference
    @OneToMany(mappedBy = "plan", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<FormularyEntry> formularyEntries = new ArrayList<>();
}

