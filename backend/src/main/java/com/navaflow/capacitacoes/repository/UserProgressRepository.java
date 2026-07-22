package com.navaflow.capacitacoes.repository;

import com.navaflow.capacitacoes.entity.UserProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserProgressRepository extends JpaRepository<UserProgress, Long> {
    Optional<UserProgress> findByUserIdAndCourseId(Long userId, Long courseId);
    List<UserProgress> findByUserId(Long userId);
    List<UserProgress> findByCourseId(Long courseId);
}
