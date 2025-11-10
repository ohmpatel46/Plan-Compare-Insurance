package com.plancompare.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Represents a drug's coverage details within a specific plan's formulary.
 * Links Plan and Drug with coverage rules (tier, copay, coinsurance, PA/ST flags).
 */
@Entity
@Table(name = "formulary_entries", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"plan_id", "drug_id"})
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FormularyEntry {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    // Ignored in JSON to prevent circular reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plan_id", nullable = false)
    @JsonIgnore
    private Plan plan;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "drug_id", nullable = false)
    @JsonIgnore
    private Drug drug;
    
    @Column(nullable = false)
    private Integer tier; // 1-5, lower is better coverage
    
    private Double copay; // Fixed copay amount (if applicable)
    
    private Double coinsurance; // Percentage (0.0-1.0) if coinsurance-based
    
    @Column(name = "prior_authorization")
    private Boolean priorAuthorization = false; // PA required
    
    @Column(name = "step_therapy")
    private Boolean stepTherapy = false; // ST required
    
    @Column(nullable = false)
    private Boolean covered = true; // Whether drug is covered at all
}

