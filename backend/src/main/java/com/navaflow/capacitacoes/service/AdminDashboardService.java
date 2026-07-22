package com.navaflow.capacitacoes.service;

import com.navaflow.capacitacoes.dto.AdminDashboardDTO;
import com.navaflow.capacitacoes.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

@Service
public class AdminDashboardService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private MaterialRepository materialRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    public AdminDashboardDTO getDashboardMetrics() {
        AdminDashboardDTO dashboard = new AdminDashboardDTO();

        // Count total entities
        long totalUsers = userRepository.count();
        long totalCourses = courseRepository.count();
        long totalCategories = categoryRepository.count();
        long totalMaterials = materialRepository.count();

        // Count enrollments by status
        long activeEnrollments = enrollmentRepository.findAll().stream()
                .filter(e -> "ACTIVE".equals(e.getStatus().toString()))
                .count();
        long completedEnrollments = enrollmentRepository.findAll().stream()
                .filter(e -> "COMPLETED".equals(e.getStatus().toString()))
                .count();

        // Calculate completion rate
        long totalEnrollments = enrollmentRepository.count();
        double completionRate = totalEnrollments > 0 ? (completedEnrollments * 100.0) / totalEnrollments : 0.0;

        // Count recent audit logs (last 7 days)
        long recentAuditLogs = auditLogRepository.findAll(PageRequest.of(0, Integer.MAX_VALUE)).getTotalElements();

        // Calculate engagement rate
        double engagementRate = totalUsers > 0 ? (activeEnrollments * 100.0) / totalUsers : 0.0;

        // Set all metrics
        dashboard.setTotalUsers((int) totalUsers);
        dashboard.setTotalCourses((int) totalCourses);
        dashboard.setTotalCategories((int) totalCategories);
        dashboard.setTotalMaterials((int) totalMaterials);
        dashboard.setActiveEnrollments((int) activeEnrollments);
        dashboard.setCompletedEnrollments((int) completedEnrollments);
        dashboard.setAverageCompletionRate(completionRate);
        dashboard.setRecentAuditLogsCount((int) recentAuditLogs);
        dashboard.setPendingApprovals(0); // Can be extended based on approval workflow
        dashboard.setUserEngagementRate(engagementRate);

        return dashboard;
    }
}
