package com.navaflow.capacitacoes.repository;

import com.navaflow.capacitacoes.entity.ComplianceReport;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ComplianceReportRepository extends JpaRepository<ComplianceReport, Long> {
    Page<ComplianceReport> findByReportType(String reportType, Pageable pageable);
    List<ComplianceReport> findByGeneratedAtBetween(LocalDateTime startDate, LocalDateTime endDate);
    Page<ComplianceReport> findAll(Pageable pageable);
}
