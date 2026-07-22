package com.navaflow.capacitacoes.controller;

import com.navaflow.capacitacoes.dto.CreateMaterialRequest;
import com.navaflow.capacitacoes.dto.MaterialDTO;
import com.navaflow.capacitacoes.service.MaterialService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/materials")
@RequiredArgsConstructor
public class MaterialController {
    private final MaterialService materialService;
    private static final String UPLOAD_DIR = "uploads/materials";

    @PostMapping
    public ResponseEntity<MaterialDTO> createMaterial(@Valid @RequestBody CreateMaterialRequest request) {
        MaterialDTO material = materialService.createMaterial(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(material);
    }

    @PostMapping("/{id}/upload")
    public ResponseEntity<MaterialDTO> uploadFile(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) throws IOException {
        MaterialDTO material = materialService.uploadMaterialFile(id, file);
        return ResponseEntity.ok(material);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaterialDTO> getMaterial(@PathVariable Long id) {
        MaterialDTO material = materialService.getMaterial(id);
        return ResponseEntity.ok(material);
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<MaterialDTO>> getMaterialsByCourse(@PathVariable Long courseId) {
        List<MaterialDTO> materials = materialService.getMaterialsByCourse(courseId);
        return ResponseEntity.ok(materials);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MaterialDTO> updateMaterial(
            @PathVariable Long id,
            @Valid @RequestBody CreateMaterialRequest request) {
        MaterialDTO material = materialService.updateMaterial(id, request);
        return ResponseEntity.ok(material);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMaterial(@PathVariable Long id) {
        materialService.deleteMaterial(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/download/{fileName}")
    public ResponseEntity<byte[]> downloadFile(@PathVariable String fileName) throws IOException {
        byte[] fileContent = Files.readAllBytes(Paths.get(UPLOAD_DIR, fileName));
        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=" + fileName)
                .body(fileContent);
    }
}
