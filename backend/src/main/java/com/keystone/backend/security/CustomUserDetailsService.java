package com.keystone.backend.security;

import com.keystone.backend.entity.User;
import com.keystone.backend.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        boolean enabled = Boolean.TRUE.equals(user.getEnabled());

        Long customerId = user.getCustomer() != null
                ? user.getCustomer().getId()
                : null;
        Long engineerId = user.getEngineer() != null
                ? user.getEngineer().getId()
                : null;

        return new UserPrincipal(
                user.getId(),
                user.getEmail(),
                user.getPassword(),
                user.getRole().getName(),
                customerId,
                engineerId,
                enabled);
    }
}
