package com.keystone.backend.controller;

import com.keystone.backend.dto.request.PartRequest;
import com.keystone.backend.dto.request.PartUsageRequest;
import com.keystone.backend.dto.request.TimeLogRequest;
import com.keystone.backend.dto.response.PartResponse;
import com.keystone.backend.service.PartsTimeService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class PartsTimeController {

    private final PartsTimeService partsTimeService;

    public PartsTimeController(PartsTimeService partsTimeService) {
        this.partsTimeService = partsTimeService;
    }

    /** Parts inventory listing — Manager/Admin only (not Dispatcher/Technician). */
    @GetMapping("/api/parts")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public List<PartResponse> listParts() {
        return partsTimeService.listParts();
    }

    @PostMapping("/api/parts")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public PartResponse createPart(@Valid @RequestBody PartRequest request) {
        return partsTimeService.createPart(request);
    }

    @PutMapping("/api/parts/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public PartResponse updatePart(@PathVariable Long id, @Valid @RequestBody PartRequest request) {
        return partsTimeService.updatePart(id, request);
    }

    /** Consume parts on a work order — Technician (assigned) or Manager/Admin. */
    @PostMapping({"/api/work-orders/{id}/parts", "/api/service-requests/{id}/parts"})
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','TECHNICIAN')")
    public PartResponse consumePart(
            @PathVariable Long id,
            @Valid @RequestBody PartUsageRequest request) {
        return partsTimeService.consumePart(id, request);
    }

    @PostMapping({"/api/work-orders/{id}/time", "/api/service-requests/{id}/time"})
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN')")
    public ResponseEntity<Void> logTime(
            @PathVariable Long id,
            @Valid @RequestBody TimeLogRequest request) {
        partsTimeService.logTime(id, request);
        return ResponseEntity.ok().build();
    }
}
