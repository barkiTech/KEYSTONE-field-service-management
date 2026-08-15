package com.keystone.backend.controller;

import com.keystone.backend.dto.request.EngineerRequest;
import com.keystone.backend.dto.response.EngineerResponse;
import com.keystone.backend.service.EngineerService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/engineers")
public class EngineerController {

    private final EngineerService engineerService;

    public EngineerController(EngineerService engineerService) {
        this.engineerService = engineerService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<EngineerResponse> createEngineer(
            @Valid @RequestBody EngineerRequest request) {

        return ResponseEntity.ok(engineerService.createEngineer(request));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER')")
    public ResponseEntity<Page<EngineerResponse>> getAllEngineers(
            @PageableDefault(size = 50) Pageable pageable) {
        List<EngineerResponse> all = engineerService.getAllEngineers();
        return ResponseEntity.ok(toPage(all, pageable));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','TECHNICIAN')")
    public ResponseEntity<EngineerResponse> getEngineerById(@PathVariable Long id) {
        return ResponseEntity.ok(engineerService.getEngineerById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<EngineerResponse> updateEngineer(
            @PathVariable Long id,
            @Valid @RequestBody EngineerRequest request) {

        return ResponseEntity.ok(engineerService.updateEngineer(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public ResponseEntity<String> deleteEngineer(@PathVariable Long id) {
        engineerService.deleteEngineer(id);
        return ResponseEntity.ok("Engineer deleted successfully.");
    }

    private Page<EngineerResponse> toPage(List<EngineerResponse> all, Pageable pageable) {
        if (pageable.isUnpaged()) {
            return new PageImpl<>(all);
        }
        int start = (int) pageable.getOffset();
        int end = Math.min(start + pageable.getPageSize(), all.size());
        List<EngineerResponse> content = start > all.size() ? List.of() : all.subList(start, end);
        return new PageImpl<>(content, pageable, all.size());
    }
}
