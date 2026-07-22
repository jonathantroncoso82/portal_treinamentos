package com.navaflow.capacitacoes.controller;

import com.navaflow.capacitacoes.dto.AuditLogDTO;
import com.navaflow.capacitacoes.security.RequireRole;
import com.navaflow.capacitacoes.service.AuditService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/audit")
@CrossOrigin(origins = "*")
public class AuditController {

    @Autowired
    private AuditService auditService;

    @GetMapping
    @RequireRole({"ADMIN"})
    public ResponseEntity<Page<AuditLogDTO>> getAllAuditLogs(Pageable pageable) {
        Page<AuditLogDTO> logs = auditService.getAllAuditLogs(pageable);
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/user/{userId}")
    @RequireRole({"ADMIN"})
    public ResponseEntity<Page<AuditLogDTO>> getAuditLogsByUser(
            @PathVariable Long userId,
            Pageable pageable) {
        Page<AuditLogDTO> logs = auditService.getAuditLogsByUser(userId, pageable);
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/entity/{entityType}")
    @RequireRole({"ADMIN"})
    public ResponseEntity<Page<AuditLogDTO>> getAuditLogsByEntityType(
            @PathVariable String entityType,
            Pageable pageable) {
        Page<AuditLogDTO> logs = auditService.getAuditLogsByEntityType(entityType, pageable);
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/action/{action}")
    @RequireRole({"ADMIN"})
    public ResponseEntity<Page<AuditLogDTO>> getAuditLogsByAction(
            @PathVariable String action,
            Pageable pageable) {
        Page<AuditLogDTO> logs = auditService.getAuditLogsByAction(action, pageable);
        return ResponseEntity.ok(logs);
    }

    @GetMapping("/date-range")
    @RequireRole({"ADMIN"})
    public ResponseEntity<List<AuditLogDTO>> getAuditLogsByDateRange(
            @RequestParam LocalDateTime startDate,
            @RequestParam LocalDateTime endDate) {
        List<AuditLogDTO> logs = auditService.getAuditLogsByDateRange(startDate, endDate);
        return ResponseEntity.ok(logs);
    }
}
