package com.navaflow.capacitacoes.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateMaterialRequest {
    @NotNull(message = "Course ID is required")
    private Long courseId;

    @NotBlank(message = "Material title is required")
    private String title;

    private String description;

    @NotBlank(message = "Material type is required")
    private String materialType;

    private Integer sequenceOrder;
}
