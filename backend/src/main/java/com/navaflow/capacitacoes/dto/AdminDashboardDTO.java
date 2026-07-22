package com.navaflow.capacitacoes.dto;

public class AdminDashboardDTO {
    private Integer totalUsers;
    private Integer totalCourses;
    private Integer totalCategories;
    private Integer totalMaterials;
    private Integer activeEnrollments;
    private Integer completedEnrollments;
    private Double averageCompletionRate;
    private Integer recentAuditLogsCount;
    private Integer pendingApprovals;
    private Double userEngagementRate;

    public AdminDashboardDTO() {}

    public AdminDashboardDTO(Integer totalUsers, Integer totalCourses, Integer totalCategories, Integer totalMaterials, Integer activeEnrollments, Integer completedEnrollments, Double averageCompletionRate, Integer recentAuditLogsCount, Integer pendingApprovals, Double userEngagementRate) {
        this.totalUsers = totalUsers;
        this.totalCourses = totalCourses;
        this.totalCategories = totalCategories;
        this.totalMaterials = totalMaterials;
        this.activeEnrollments = activeEnrollments;
        this.completedEnrollments = completedEnrollments;
        this.averageCompletionRate = averageCompletionRate;
        this.recentAuditLogsCount = recentAuditLogsCount;
        this.pendingApprovals = pendingApprovals;
        this.userEngagementRate = userEngagementRate;
    }

    public Integer getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(Integer totalUsers) {
        this.totalUsers = totalUsers;
    }

    public Integer getTotalCourses() {
        return totalCourses;
    }

    public void setTotalCourses(Integer totalCourses) {
        this.totalCourses = totalCourses;
    }

    public Integer getTotalCategories() {
        return totalCategories;
    }

    public void setTotalCategories(Integer totalCategories) {
        this.totalCategories = totalCategories;
    }

    public Integer getTotalMaterials() {
        return totalMaterials;
    }

    public void setTotalMaterials(Integer totalMaterials) {
        this.totalMaterials = totalMaterials;
    }

    public Integer getActiveEnrollments() {
        return activeEnrollments;
    }

    public void setActiveEnrollments(Integer activeEnrollments) {
        this.activeEnrollments = activeEnrollments;
    }

    public Integer getCompletedEnrollments() {
        return completedEnrollments;
    }

    public void setCompletedEnrollments(Integer completedEnrollments) {
        this.completedEnrollments = completedEnrollments;
    }

    public Double getAverageCompletionRate() {
        return averageCompletionRate;
    }

    public void setAverageCompletionRate(Double averageCompletionRate) {
        this.averageCompletionRate = averageCompletionRate;
    }

    public Integer getRecentAuditLogsCount() {
        return recentAuditLogsCount;
    }

    public void setRecentAuditLogsCount(Integer recentAuditLogsCount) {
        this.recentAuditLogsCount = recentAuditLogsCount;
    }

    public Integer getPendingApprovals() {
        return pendingApprovals;
    }

    public void setPendingApprovals(Integer pendingApprovals) {
        this.pendingApprovals = pendingApprovals;
    }

    public Double getUserEngagementRate() {
        return userEngagementRate;
    }

    public void setUserEngagementRate(Double userEngagementRate) {
        this.userEngagementRate = userEngagementRate;
    }
}
