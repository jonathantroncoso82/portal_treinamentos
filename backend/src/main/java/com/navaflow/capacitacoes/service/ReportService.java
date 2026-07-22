package com.navaflow.capacitacoes.service;

import com.navaflow.capacitacoes.dto.ComplianceReportDTO;
import com.navaflow.capacitacoes.entity.ComplianceReport;
import com.navaflow.capacitacoes.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReportService {

    @Autowired
    private ComplianceReportRepository complianceReportRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MaterialRepository materialRepository;

    public ComplianceReportDTO generateComplianceReport(String reportType, Long generatedBy, LocalDateTime startDate, LocalDateTime endDate) {
        ComplianceReport report = new ComplianceReport();
        report.setReportType(reportType);
        report.setGeneratedBy(generatedBy);
        report.setStartDate(startDate);
        report.setEndDate(endDate);
        report.setGeneratedAt(LocalDateTime.now());

        // Calculate metrics
        long totalUsers = userRepository.count();
        long totalCourses = courseRepository.count();
        long completedEnrollments = enrollmentRepository.findAll().stream()
                .filter(e -> "COMPLETED".equals(e.getStatus().toString()))
                .count();
        long totalEnrollments = enrollmentRepository.count();
        long pendingEnrollments = totalEnrollments - completedEnrollments;

        double completionRate = totalEnrollments > 0 ? (completedEnrollments * 100.0) / totalEnrollments : 0.0;

        report.setTotalUsers((int) totalUsers);
        report.setCompletedCourses((int) completedEnrollments);
        report.setPendingCourses((int) pendingEnrollments);
        report.setAverageCompletionRate(completionRate);

        String reportContent = generateReportContent(reportType, totalUsers, totalCourses, completedEnrollments, pendingEnrollments, completionRate);
        report.setReportContent(reportContent);

        ComplianceReport savedReport = complianceReportRepository.save(report);
        return convertToDTO(savedReport);
    }

    public Page<ComplianceReportDTO> getAllReports(Pageable pageable) {
        return complianceReportRepository.findAll(pageable)
                .map(this::convertToDTO);
    }

    public Page<ComplianceReportDTO> getReportsByType(String reportType, Pageable pageable) {
        return complianceReportRepository.findByReportType(reportType, pageable)
                .map(this::convertToDTO);
    }

    public ComplianceReportDTO getReportById(Long id) {
        return complianceReportRepository.findById(id)
                .map(this::convertToDTO)
                .orElse(null);
    }

    public List<ComplianceReportDTO> getReportsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return complianceReportRepository.findByGeneratedAtBetween(startDate, endDate)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private String generateReportContent(String reportType, long totalUsers, long totalCourses, long completedEnrollments, long pendingEnrollments, double completionRate) {
        StringBuilder content = new StringBuilder();
        content.append("Report Type: ").append(reportType).append("\n");
        content.append("Generated at: ").append(LocalDateTime.now()).append("\n\n");
        content.append("Summary:\n");
        content.append("Total Users: ").append(totalUsers).append("\n");
        content.append("Total Courses: ").append(totalCourses).append("\n");
        content.append("Completed Enrollments: ").append(completedEnrollments).append("\n");
        content.append("Pending Enrollments: ").append(pendingEnrollments).append("\n");
        content.append("Completion Rate: ").append(String.format("%.2f%%", completionRate)).append("\n");
        return content.toString();
    }

    private ComplianceReportDTO convertToDTO(ComplianceReport report) {
        return new ComplianceReportDTO(
                report.getId(),
                report.getReportType(),
                report.getGeneratedAt(),
                report.getGeneratedBy(),
                report.getReportContent(),
                report.getTotalUsers(),
                report.getCompletedCourses(),
                report.getPendingCourses(),
                report.getAverageCompletionRate(),
                report.getStatus(),
                report.getStartDate(),
                report.getEndDate()
        );
    }
}
