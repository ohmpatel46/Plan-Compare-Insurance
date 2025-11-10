package com.plancompare.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for upload response containing employer ID and record count.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UploadResponse {
    private Long employerId;
    private String message;
    private Integer recordCount;
}

