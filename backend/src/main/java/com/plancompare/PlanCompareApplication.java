package com.plancompare;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main application entry point for PlanCompare backend.
 * Provides REST API for health insurance plan comparison.
 */
@SpringBootApplication
public class PlanCompareApplication {

    public static void main(String[] args) {
        SpringApplication.run(PlanCompareApplication.class, args);
    }
}

