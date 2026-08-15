package com.keystone.backend.controller;

import com.keystone.backend.dto.request.LoginRequest;
import com.keystone.backend.dto.request.RegisterRequest;
import com.keystone.backend.dto.response.LoginResponse;
import com.keystone.backend.dto.response.MeResponse;
import com.keystone.backend.dto.response.UserResponse;
import com.keystone.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(userService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        return ResponseEntity.ok(userService.login(request));
    }

    @GetMapping("/me")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<MeResponse> me() {
        return ResponseEntity.ok(userService.me());
    }
}
