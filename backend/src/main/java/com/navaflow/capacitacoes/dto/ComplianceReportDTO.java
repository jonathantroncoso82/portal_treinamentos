package com.navaflow.capacitacoes.dto;

import java.time.LocalDateTime;

public class ComplianceReportDTO {
    private Long id;
    private String reportType;
    private LocalDateTime generatedAt;
    private Long generatedBy;
    private String reportContent;
    private Integer totalUsers;
    private Integer completedCourses;
    private Integer pendingCourses;
    private Double averageCompletionRate;
    private String status;
    private LocalDateTime startDate;
    private LocalDateTime endDate;

    public ComplianceReportDTO() {}

    public ComplianceReportDTO(Long id, String reportType, LocalDateTime generatedAt, Long generatedBy, String reportContent, Integer totalUsers, Integer completedCourses, Integer pendingCourses, Double averageCompletionRate, String status, LocalDateTime startDate, LocalDateTime endDate) {
        this.id = id;
        this.reportType = reportType;
        this.generatedAt = generatedAt;
        this.generatedBy = generatedBy;
        this.reportContent = reportContent;
        this.totalUsers = totalUsers;
        this.completedCourses = completedCourses;
        this.pendingCourses = pendingCourses;
        this.averageCompletionRate = averageCompletionRate;
        this.status = status;
        this.startDate = startDate;
        this.endDate = endDate;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getReportType() {
        return reportType;
    }

    public void setReportType(String reportType) {
        this.reportType = reportType;
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }

    public Long getGeneratedBy() {
        return generatedBy;
    }

    public void setGeneratedBy(Long generatedBy) {
        this.generatedBy = generatedBy;
    }

    public String getReportContent() {
        return reportContent;
    }

    public void setReportContent(String reportContent) {
        this.reportContent = reportContent;
    }

    public Integer getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(Integer totalUsers) {
        this.totalUsers = totalUsers;
    }

    public Integer getCompletedCourses() {
        return completedCourses;
    }

    public void setCompletedCourses(Integer completedCourses) {
        this.completedCourses = completedCourses;
    }

    public Integer getPendingCourses() {
        return pendingCourses;
    }

    public void setPendingCourses(Integer pendingCourses) {
        this.pendingCourses = pendingCourses;
    }

    public Double getAverageCompletionRate() {
        return averageCompletionRate;
    }

    public void setAverageCompletionRate(Double averageCompletionRate) {
        this.averageCompletionRate = averageCompletionRate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDateTime startDate) {
        this.startDate = startDate;
    }

    public LocalDateTime getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDateTime endDate) {
        this.endDate = endDate;
    }
}
