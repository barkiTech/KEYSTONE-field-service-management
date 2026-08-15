package com.keystone.backend.service.impl;

import org.springframework.stereotype.Service;

import com.keystone.backend.dto.request.LoginRequest;
import com.keystone.backend.dto.request.RegisterRequest;
import com.keystone.backend.dto.response.LoginResponse;
import com.keystone.backend.dto.response.MeResponse;
import com.keystone.backend.dto.response.UserResponse;
import com.keystone.backend.entity.Role;
import com.keystone.backend.entity.User;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.RoleRepository;
import com.keystone.backend.repository.UserRepository;
import com.keystone.backend.security.JwtService;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.UserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

/**
 * Public registration always assigns CUSTOMER (no privilege escalation).
 * Elevated roles are provisioned by Manager/Admin only.
 */
@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    public UserServiceImpl(
            UserRepository userRepository,
            RoleRepository roleRepository,
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists.");
        }

        Role role = roleRepository.findByName("CUSTOMER")
                .orElseThrow(() -> new RuntimeException("CUSTOMER role not found"));

        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setEnabled(true);
        user.setRole(role);
        user.setCustomer(null);
        user.setEngineer(null);

        User savedUser = userRepository.save(user);
        return toUserResponse(savedUser);
    }

    @Override
    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String token = jwtService.generateToken(request.getEmail());

        return new LoginResponse(
                token,
                user.getRole().getName(),
                user.getId(),
                user.getCustomer() != null ? user.getCustomer().getId() : null,
                user.getEngineer() != null ? user.getEngineer().getId() : null,
                "Login successful"
        );
    }

    @Override
    public MeResponse me() {
        UserPrincipal principal = SecurityUtils.currentUser();
        User user = userRepository.findById(principal.getUserId())
                .orElseThrow(() -> new AccessDeniedException("User not found"));

        MeResponse response = new MeResponse();
        response.setUserId(user.getId());
        response.setEmail(user.getEmail());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setRole(user.getRole().getName());
        response.setCustomerId(user.getCustomer() != null ? user.getCustomer().getId() : null);
        response.setEngineerId(user.getEngineer() != null ? user.getEngineer().getId() : null);
        response.setEnabled(Boolean.TRUE.equals(user.getEnabled()));
        return response;
    }

    private UserResponse toUserResponse(User savedUser) {
        UserResponse response = new UserResponse();
        response.setId(savedUser.getId());
        response.setFirstName(savedUser.getFirstName());
        response.setLastName(savedUser.getLastName());
        response.setEmail(savedUser.getEmail());
        response.setPhone(savedUser.getPhone());
        response.setRole(savedUser.getRole().getName());
        response.setEnabled(Boolean.TRUE.equals(savedUser.getEnabled()));
        response.setCustomerId(savedUser.getCustomer() != null ? savedUser.getCustomer().getId() : null);
        response.setEngineerId(savedUser.getEngineer() != null ? savedUser.getEngineer().getId() : null);
        return response;
    }
}
