package com.keystone.backend.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.keystone.backend.dto.request.SiteRequest;
import com.keystone.backend.dto.response.SiteResponse;
import com.keystone.backend.service.SiteService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/sites")
public class SiteController {

    private final SiteService siteService;

    public SiteController(SiteService siteService) {
        this.siteService = siteService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','CUSTOMER')")
    public ResponseEntity<SiteResponse> createSite(
            @Valid @RequestBody SiteRequest request) {

        return ResponseEntity.ok(siteService.createSite(request));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','CUSTOMER')")
    public ResponseEntity<Page<SiteResponse>> getAllSites(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long customerId,
            @PageableDefault(size = 50) Pageable pageable) {
        return ResponseEntity.ok(siteService.searchSites(search, customerId, pageable));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','CUSTOMER')")
    public ResponseEntity<SiteResponse> getSite(
            @PathVariable Long id) {

        return ResponseEntity.ok(siteService.getSiteById(id));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER','CUSTOMER')")
    public ResponseEntity<SiteResponse> updateSite(
            @PathVariable Long id,
            @Valid @RequestBody SiteRequest request) {

        return ResponseEntity.ok(siteService.updateSite(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER','DISPATCHER')")
    public ResponseEntity<String> deleteSite(
            @PathVariable Long id) {

        siteService.deleteSite(id);
        return ResponseEntity.ok("Site deleted successfully.");
    }
}
