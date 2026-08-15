package com.keystone.backend.security;

import com.keystone.backend.entity.Role;
import com.keystone.backend.entity.User;
import com.keystone.backend.repository.RoleRepository;
import com.keystone.backend.repository.UserRepository;
import com.keystone.backend.service.impl.UserServiceImpl;
import com.keystone.backend.dto.request.RegisterRequest;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RegistrationSecurityTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private RoleRepository roleRepository;

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtService jwtService;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private UserServiceImpl userService;

    @Test
    void publicRegisterAlwaysAssignsCustomerIgnoringAdminRoleId() {
        Role customerRole = new Role();
        customerRole.setId(4L);
        customerRole.setName("CUSTOMER");

        when(userRepository.existsByEmail("new@example.com")).thenReturn(false);
        when(roleRepository.findByName("CUSTOMER")).thenReturn(Optional.of(customerRole));
        when(passwordEncoder.encode("password123")).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User saved = invocation.getArgument(0);
            saved.setId(100L);
            return saved;
        });

        RegisterRequest request = new RegisterRequest();
        request.setFirstName("New");
        request.setLastName("User");
        request.setEmail("new@example.com");
        request.setPassword("password123");
        request.setRoleId(1L); // attempted ADMIN escalation

        var response = userService.register(request);

        assertEquals("CUSTOMER", response.getRole());

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());
        assertEquals("CUSTOMER", captor.getValue().getRole().getName());
    }

    @Test
    void publicRegisterIgnoresManagerRoleId() {
        Role customerRole = new Role();
        customerRole.setId(4L);
        customerRole.setName("CUSTOMER");

        when(userRepository.existsByEmail("mgr@example.com")).thenReturn(false);
        when(roleRepository.findByName("CUSTOMER")).thenReturn(Optional.of(customerRole));
        when(passwordEncoder.encode("password123")).thenReturn("hashed");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
            User saved = invocation.getArgument(0);
            saved.setId(101L);
            return saved;
        });

        RegisterRequest request = new RegisterRequest();
        request.setFirstName("WouldBe");
        request.setLastName("Manager");
        request.setEmail("mgr@example.com");
        request.setPassword("password123");
        request.setRoleId(2L); // attempted MANAGER escalation

        assertEquals("CUSTOMER", userService.register(request).getRole());
    }
}
