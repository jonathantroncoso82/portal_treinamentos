package com.navaflow.capacitacoes.service;

import com.navaflow.capacitacoes.dto.CreateMaterialRequest;
import com.navaflow.capacitacoes.dto.MaterialDTO;
import com.navaflow.capacitacoes.entity.Course;
import com.navaflow.capacitacoes.entity.Material;
import com.navaflow.capacitacoes.entity.MaterialType;
import com.navaflow.capacitacoes.repository.CourseRepository;
import com.navaflow.capacitacoes.repository.MaterialRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class MaterialService {
    private final MaterialRepository materialRepository;
    private final CourseRepository courseRepository;
    private static final String UPLOAD_DIR = "uploads/materials";
    private static final long MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB

    public MaterialDTO createMaterial(CreateMaterialRequest request) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new RuntimeException("Course not found"));

        Material material = new Material();
        material.setCourse(course);
        material.setTitle(request.getTitle());
        material.setDescription(request.getDescription());
        material.setMaterialType(MaterialType.valueOf(request.getMaterialType()));
        material.setSequenceOrder(request.getSequenceOrder() != null ? request.getSequenceOrder() : 0);
        material.setCreatedAt(LocalDateTime.now());
        material.setUpdatedAt(LocalDateTime.now());

        Material saved = materialRepository.save(material);
        return convertToDTO(saved);
    }

    public MaterialDTO uploadMaterialFile(Long materialId, MultipartFile file) throws IOException {
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new RuntimeException("File size exceeds maximum limit of 100MB");
        }

        Material material = materialRepository.findById(materialId)
                .orElseThrow(() -> new RuntimeException("Material not found"));

        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path uploadPath = Paths.get(UPLOAD_DIR);
        Files.createDirectories(uploadPath);
        Files.write(uploadPath.resolve(fileName), file.getBytes());

        material.setFileName(file.getOriginalFilename());
        material.setFileUrl("/api/materials/download/" + fileName);
        material.setFileSizeBytes(file.getSize());
        material.setUpdatedAt(LocalDateTime.now());

        Material updated = materialRepository.save(material);
        return convertToDTO(updated);
    }

    public MaterialDTO getMaterial(Long id) {
        Material material = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));
        return convertToDTO(material);
    }

    public List<MaterialDTO> getMaterialsByCourse(Long courseId) {
        return materialRepository.findByCourseId(courseId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public MaterialDTO updateMaterial(Long id, CreateMaterialRequest request) {
        Material material = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));

        material.setTitle(request.getTitle());
        material.setDescription(request.getDescription());
        material.setMaterialType(MaterialType.valueOf(request.getMaterialType()));
        if (request.getSequenceOrder() != null) {
            material.setSequenceOrder(request.getSequenceOrder());
        }
        material.setUpdatedAt(LocalDateTime.now());

        Material updated = materialRepository.save(material);
        return convertToDTO(updated);
    }

    public void deleteMaterial(Long id) {
        Material material = materialRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Material not found"));

        if (material.getFileUrl() != null) {
            try {
                String fileName = material.getFileUrl().substring(material.getFileUrl().lastIndexOf('/') + 1);
                Files.deleteIfExists(Paths.get(UPLOAD_DIR, fileName));
            } catch (IOException e) {
                // Log error but continue with deletion
            }
        }

        materialRepository.delete(material);
    }

    private MaterialDTO convertToDTO(Material material) {
        MaterialDTO dto = new MaterialDTO();
        dto.setId(material.getId());
        dto.setCourseId(material.getCourse().getId());
        dto.setTitle(material.getTitle());
        dto.setDescription(material.getDescription());
        dto.setMaterialType(material.getMaterialType().name());
        dto.setFileUrl(material.getFileUrl());
        dto.setFileName(material.getFileName());
        dto.setFileSizeBytes(material.getFileSizeBytes());
        dto.setSequenceOrder(material.getSequenceOrder());
        dto.setCreatedAt(material.getCreatedAt());
        dto.setUpdatedAt(material.getUpdatedAt());
        return dto;
    }
}
