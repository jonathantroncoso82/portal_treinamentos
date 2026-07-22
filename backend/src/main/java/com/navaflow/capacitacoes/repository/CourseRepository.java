package com.navaflow.capacitacoes.repository;

import com.navaflow.capacitacoes.entity.Course;
import com.navaflow.capacitacoes.entity.CourseStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByStatus(CourseStatus status);
    List<Course> findByCategory(String category);
    List<Course> findByInstructorId(Long instructorId);
}
