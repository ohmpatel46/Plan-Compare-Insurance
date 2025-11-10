package com.plancompare.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * Represents a prescription drug that can be covered by plans.
 */
@Entity
@Table(name = "drugs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Drug {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String name; // Drug name (e.g., "Lisinopril 10mg")
    
    @Column(nullable = false)
    private String ndc; // National Drug Code
    
    private String therapeuticClass;
    
    // One-to-many relationship with formulary entries
    // Ignored in JSON to prevent circular reference
    @OneToMany(mappedBy = "drug", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<FormularyEntry> formularyEntries = new ArrayList<>();
}

