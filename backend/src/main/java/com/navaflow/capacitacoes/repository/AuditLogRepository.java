package com.navaflow.capacitacoes.repository;

import com.navaflow.capacitacoes.entity.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    Page<AuditLog> findByUserId(Long userId, Pageable pageable);
    Page<AuditLog> findByEntityType(String entityType, Pageable pageable);
    Page<AuditLog> findByAction(String action, Pageable pageable);
    List<AuditLog> findByTimestampBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<AuditLog> findAll(Pageable pageable);
}
