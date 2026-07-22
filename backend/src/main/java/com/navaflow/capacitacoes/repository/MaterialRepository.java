package com.navaflow.capacitacoes.repository;

import com.navaflow.capacitacoes.entity.Material;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MaterialRepository extends JpaRepository<Material, Long> {
    List<Material> findByCourseIdOrderBySequenceOrder(Long courseId);
}
