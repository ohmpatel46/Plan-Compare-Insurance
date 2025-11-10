package com.plancompare.repository;

import com.plancompare.model.Drug;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for Drug entities.
 */
@Repository
public interface DrugRepository extends JpaRepository<Drug, Long> {
    Optional<Drug> findByName(String name);
    Optional<Drug> findByNdc(String ndc);
}

