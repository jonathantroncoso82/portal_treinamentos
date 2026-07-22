package com.navaflow.capacitacoes.controller;

import com.navaflow.capacitacoes.dto.UserProgressDTO;
import com.navaflow.capacitacoes.service.UserProgressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class UserProgressController {
    private final UserProgressService userProgressService;

    @PostMapping("/initialize")
    public ResponseEntity<UserProgressDTO> initializeProgress(
            @RequestParam Long userId,
            @RequestParam Long courseId) {
        UserProgressDTO progress = userProgressService.initializeProgress(userId, courseId);
        return ResponseEntity.status(HttpStatus.CREATED).body(progress);
    }

    @PutMapping("/update")
    public ResponseEntity<UserProgressDTO> updateProgress(
            @RequestParam Long userId,
            @RequestParam Long courseId,
            @RequestParam Integer materialsCompleted) {
        UserProgressDTO progress = userProgressService.updateProgress(userId, courseId, materialsCompleted);
        return ResponseEntity.ok(progress);
    }

    @GetMapping
    public ResponseEntity<UserProgressDTO> getProgress(
            @RequestParam Long userId,
            @RequestParam Long courseId) {
        UserProgressDTO progress = userProgressService.getProgress(userId, courseId);
        return ResponseEntity.ok(progress);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<UserProgressDTO>> getUserProgress(@PathVariable Long userId) {
        List<UserProgressDTO> progressList = userProgressService.getUserProgress(userId);
        return ResponseEntity.ok(progressList);
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<UserProgressDTO>> getCourseProgress(@PathVariable Long courseId) {
        List<UserProgressDTO> progressList = userProgressService.getCourseProgress(courseId);
        return ResponseEntity.ok(progressList);
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteProgress(
            @RequestParam Long userId,
            @RequestParam Long courseId) {
        userProgressService.deleteProgress(userId, courseId);
        return ResponseEntity.noContent().build();
    }
}
