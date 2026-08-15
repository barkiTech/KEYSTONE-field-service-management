package com.keystone.backend.security;

import com.keystone.backend.entity.User;
import com.keystone.backend.entity.Role;
import com.keystone.backend.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DisabledUserDetailsTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private CustomUserDetailsService userDetailsService;

    @Test
    void disabledUserIsNotEnabled() {
        Role role = new Role();
        role.setName("CUSTOMER");

        User user = new User();
        user.setId(1L);
        user.setEmail("disabled@example.com");
        user.setPassword("hashed");
        user.setEnabled(false);
        user.setRole(role);

        when(userRepository.findByEmail("disabled@example.com"))
                .thenReturn(Optional.of(user));

        UserDetails details = userDetailsService.loadUserByUsername("disabled@example.com");

        assertFalse(details.isEnabled());
    }

    @Test
    void enabledUserIsEnabled() {
        Role role = new Role();
        role.setName("MANAGER");

        User user = new User();
        user.setId(2L);
        user.setEmail("ok@example.com");
        user.setPassword("hashed");
        user.setEnabled(true);
        user.setRole(role);

        when(userRepository.findByEmail("ok@example.com"))
                .thenReturn(Optional.of(user));

        UserDetails details = userDetailsService.loadUserByUsername("ok@example.com");

        assertTrue(details.isEnabled());
    }
}
