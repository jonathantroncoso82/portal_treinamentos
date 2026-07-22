package com.navaflow.capacitacoes.service;

import com.navaflow.capacitacoes.dto.UserProgressDTO;
import com.navaflow.capacitacoes.entity.Course;
import com.navaflow.capacitacoes.entity.User;
import com.navaflow.capacitacoes.entity.UserProgress;
import com.navaflow.capacitacoes.repository.CourseRepository;
import com.navaflow.capacitacoes.repository.MaterialRepository;
import com.navaflow.capacitacoes.repository.UserProgressRepository;
import com.navaflow.capacitacoes.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class UserProgressService {
    private final UserProgressRepository userProgressRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final MaterialRepository materialRepository;

    public UserProgressDTO initializeProgress(Long userId, Long courseId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        UserProgress existing = userProgressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElse(null);
        if (existing != null) {
            return convertToDTO(existing);
        }

        UserProgress progress = new UserProgress();
        progress.setUser(user);
        progress.setCourse(course);
        progress.setProgressPercentage(0);
        progress.setMaterialsCompleted(0);
        progress.setTotalMaterials((int) materialRepository.countByCourseId(courseId));
        progress.setLastAccessed(LocalDateTime.now());
        progress.setCreatedAt(LocalDateTime.now());
        progress.setUpdatedAt(LocalDateTime.now());

        UserProgress saved = userProgressRepository.save(progress);
        return convertToDTO(saved);
    }

    public UserProgressDTO updateProgress(Long userId, Long courseId, Integer materialsCompleted) {
        UserProgress progress = userProgressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Progress record not found"));

        progress.setMaterialsCompleted(materialsCompleted);
        if (progress.getTotalMaterials() > 0) {
            int percentage = (materialsCompleted * 100) / progress.getTotalMaterials();
            progress.setProgressPercentage(Math.min(percentage, 100));
        }
        progress.setLastAccessed(LocalDateTime.now());

        if (progress.getProgressPercentage() == 100 && progress.getCompletedAt() == null) {
            progress.setCompletedAt(LocalDateTime.now());
        }

        progress.setUpdatedAt(LocalDateTime.now());
        UserProgress updated = userProgressRepository.save(progress);
        return convertToDTO(updated);
    }

    public UserProgressDTO getProgress(Long userId, Long courseId) {
        UserProgress progress = userProgressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Progress record not found"));
        return convertToDTO(progress);
    }

    public List<UserProgressDTO> getUserProgress(Long userId) {
        return userProgressRepository.findByUserId(userId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<UserProgressDTO> getCourseProgress(Long courseId) {
        return userProgressRepository.findByCourseId(courseId).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public void deleteProgress(Long userId, Long courseId) {
        UserProgress progress = userProgressRepository.findByUserIdAndCourseId(userId, courseId)
                .orElseThrow(() -> new RuntimeException("Progress record not found"));
        userProgressRepository.delete(progress);
    }

    private UserProgressDTO convertToDTO(UserProgress progress) {
        UserProgressDTO dto = new UserProgressDTO();
        dto.setId(progress.getId());
        dto.setUserId(progress.getUser().getId());
        dto.setCourseId(progress.getCourse().getId());
        dto.setCourseName(progress.getCourse().getTitle());
        dto.setProgressPercentage(progress.getProgressPercentage());
        dto.setMaterialsCompleted(progress.getMaterialsCompleted());
        dto.setTotalMaterials(progress.getTotalMaterials());
        dto.setLastAccessed(progress.getLastAccessed());
        dto.setCompletedAt(progress.getCompletedAt());
        dto.setCreatedAt(progress.getCreatedAt());
        return dto;
    }
}
