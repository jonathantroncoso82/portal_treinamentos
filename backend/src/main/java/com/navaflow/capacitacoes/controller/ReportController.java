package com.navaflow.capacitacoes.controller;

import com.navaflow.capacitacoes.dto.ComplianceReportDTO;
import com.navaflow.capacitacoes.security.RequireRole;
import com.navaflow.capacitacoes.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @PostMapping("/generate")
    @RequireRole({"ADMIN", "MANAGER"})
    public ResponseEntity<ComplianceReportDTO> generateReport(
            @RequestParam String reportType,
            @RequestParam Long generatedBy,
            @RequestParam(required = false) LocalDateTime startDate,
            @RequestParam(required = false) LocalDateTime endDate) {
        ComplianceReportDTO report = reportService.generateComplianceReport(reportType, generatedBy, startDate, endDate);
        return ResponseEntity.ok(report);
    }

    @GetMapping
    @RequireRole({"ADMIN", "MANAGER"})
    public ResponseEntity<Page<ComplianceReportDTO>> getAllReports(Pageable pageable) {
        Page<ComplianceReportDTO> reports = reportService.getAllReports(pageable);
        return ResponseEntity.ok(reports);
    }

    @GetMapping("/type/{reportType}")
    @RequireRole({"ADMIN", "MANAGER"})
    public ResponseEntity<Page<ComplianceReportDTO>> getReportsByType(
            @PathVariable String reportType,
            Pageable pageable) {
        Page<ComplianceReportDTO> reports = reportService.getReportsByType(reportType, pageable);
        return ResponseEntity.ok(reports);
    }

    @GetMapping("/{id}")
    @RequireRole({"ADMIN", "MANAGER"})
    public ResponseEntity<ComplianceReportDTO> getReportById(@PathVariable Long id) {
        ComplianceReportDTO report = reportService.getReportById(id);
        if (report != null) {
            return ResponseEntity.ok(report);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/date-range")
    @RequireRole({"ADMIN", "MANAGER"})
    public ResponseEntity<List<ComplianceReportDTO>> getReportsByDateRange(
            @RequestParam LocalDateTime startDate,
            @RequestParam LocalDateTime endDate) {
        List<ComplianceReportDTO> reports = reportService.getReportsByDateRange(startDate, endDate);
        return ResponseEntity.ok(reports);
    }
}
