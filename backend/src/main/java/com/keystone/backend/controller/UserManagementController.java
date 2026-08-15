package com.keystone.backend.controller;

import com.keystone.backend.dto.request.AdminUserRequest;
import com.keystone.backend.dto.response.UserResponse;
import com.keystone.backend.service.AdminUserService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserManagementController {

    private final AdminUserService adminUserService;

    public UserManagementController(AdminUserService adminUserService) {
        this.adminUserService = adminUserService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public List<UserResponse> list() {
        return adminUserService.listUsers();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserResponse get(@PathVariable Long id) {
        return adminUserService.getUser(id);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserResponse create(@Valid @RequestBody AdminUserRequest request) {
        return adminUserService.createUser(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserResponse update(@PathVariable Long id, @Valid @RequestBody AdminUserRequest request) {
        return adminUserService.updateUser(id, request);
    }

    @PutMapping("/{id}/enabled")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public UserResponse setEnabled(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
        Boolean enabled = body.get("enabled");
        if (enabled == null) {
            throw new RuntimeException("enabled is required");
        }
        return adminUserService.setEnabled(id, enabled);
    }
}
