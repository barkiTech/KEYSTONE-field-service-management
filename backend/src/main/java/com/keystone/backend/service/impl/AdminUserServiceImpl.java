package com.keystone.backend.service.impl;

import com.keystone.backend.dto.request.AdminUserRequest;
import com.keystone.backend.dto.response.UserResponse;
import com.keystone.backend.entity.Role;
import com.keystone.backend.entity.User;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.exception.ResourceNotFoundException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.RoleRepository;
import com.keystone.backend.repository.UserRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.service.AdminUserService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AdminUserServiceImpl implements AdminUserService {

    private static final Set<String> ALLOWED_ROLES = Set.of(
            "ADMIN", "MANAGER", "DISPATCHER", "TECHNICIAN", "CUSTOMER");

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final CustomerRepository customerRepository;
    private final EngineerRepository engineerRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserServiceImpl(
            UserRepository userRepository,
            RoleRepository roleRepository,
            CustomerRepository customerRepository,
            EngineerRepository engineerRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.customerRepository = customerRepository;
        this.engineerRepository = engineerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    private void requireManager() {
        if (!SecurityUtils.currentUser().isAdminOrManager()) {
            throw new AccessDeniedException("Access denied");
        }
    }

    @Override
    public List<UserResponse> listUsers() {
        requireManager();
        return userRepository.findAll().stream().map(this::map).collect(Collectors.toList());
    }

    @Override
    public UserResponse getUser(Long id) {
        requireManager();
        return map(userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found")));
    }

    @Override
    @Transactional
    public UserResponse createUser(AdminUserRequest request) {
        requireManager();
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        if (request.getPassword() == null || request.getPassword().isBlank()) {
            throw new RuntimeException("Password is required");
        }

        User user = new User();
        apply(user, request, true);
        return map(userRepository.save(user));
    }

    @Override
    @Transactional
    public UserResponse updateUser(Long id, AdminUserRequest request) {
        requireManager();
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        apply(user, request, false);
        return map(userRepository.save(user));
    }

    @Override
    @Transactional
    public UserResponse setEnabled(Long id, boolean enabled) {
        requireManager();
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setEnabled(enabled);
        return map(userRepository.save(user));
    }

    private void apply(User user, AdminUserRequest request, boolean creating) {
        String roleName = request.getRole().trim().toUpperCase();
        if (!ALLOWED_ROLES.contains(roleName)) {
            throw new RuntimeException("Invalid role");
        }

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setRole(role);
        user.setEnabled(request.getEnabled() == null || request.getEnabled());

        if (creating || (request.getPassword() != null && !request.getPassword().isBlank())) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        if (request.getCustomerId() != null) {
            user.setCustomer(customerRepository.findById(request.getCustomerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Customer not found")));
        } else {
            user.setCustomer(null);
        }

        if (request.getEngineerId() != null) {
            user.setEngineer(engineerRepository.findById(request.getEngineerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Engineer not found")));
        } else {
            user.setEngineer(null);
        }
    }

    private UserResponse map(User user) {
        UserResponse r = new UserResponse();
        r.setId(user.getId());
        r.setFirstName(user.getFirstName());
        r.setLastName(user.getLastName());
        r.setEmail(user.getEmail());
        r.setPhone(user.getPhone());
        r.setRole(user.getRole().getName());
        r.setEnabled(Boolean.TRUE.equals(user.getEnabled()));
        r.setCustomerId(user.getCustomer() != null ? user.getCustomer().getId() : null);
        r.setEngineerId(user.getEngineer() != null ? user.getEngineer().getId() : null);
        return r;
    }
}
