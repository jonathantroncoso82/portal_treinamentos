package com.navaflow.capacitacoes.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserProgressDTO {
    private Long id;
    private Long userId;
    private Long courseId;
    private String courseName;
    private Integer progressPercentage;
    private Integer materialsCompleted;
    private Integer totalMaterials;
    private LocalDateTime lastAccessed;
    private LocalDateTime completedAt;
    private LocalDateTime createdAt;
}
