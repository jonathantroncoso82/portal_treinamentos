package com.navaflow.capacitacoes.controller;

import com.navaflow.capacitacoes.dto.AdminDashboardDTO;
import com.navaflow.capacitacoes.security.RequireRole;
import com.navaflow.capacitacoes.service.AdminDashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin(origins = "*")
public class AdminDashboardController {

    @Autowired
    private AdminDashboardService adminDashboardService;

    @GetMapping("/metrics")
    @RequireRole({"ADMIN"})
    public ResponseEntity<AdminDashboardDTO> getDashboardMetrics() {
        AdminDashboardDTO metrics = adminDashboardService.getDashboardMetrics();
        return ResponseEntity.ok(metrics);
    }
}
