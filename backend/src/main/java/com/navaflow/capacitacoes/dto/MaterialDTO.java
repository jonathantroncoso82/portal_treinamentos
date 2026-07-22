package com.navaflow.capacitacoes.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MaterialDTO {
    private Long id;
    private Long courseId;
    private String title;
    private String description;
    private String materialType;
    private String fileUrl;
    private String fileName;
    private Long fileSizeBytes;
    private Integer sequenceOrder;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
