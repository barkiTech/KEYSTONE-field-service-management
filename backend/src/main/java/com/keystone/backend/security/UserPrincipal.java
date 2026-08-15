package com.keystone.backend.security;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

/**
 * Authenticated KEYSTONE user principal.
 * Official roles: DISPATCHER, TECHNICIAN, MANAGER, ADMIN, CUSTOMER.
 */
public class UserPrincipal implements UserDetails {

    private final Long userId;
    private final String email;
    private final String password;
    private final String role;
    private final Long customerId;
    private final Long engineerId;
    private final boolean enabled;

    public UserPrincipal(
            Long userId,
            String email,
            String password,
            String role,
            Long customerId,
            Long engineerId,
            boolean enabled) {
        this.userId = userId;
        this.email = email;
        this.password = password;
        this.role = role;
        this.customerId = customerId;
        this.engineerId = engineerId;
        this.enabled = enabled;
    }

    public Long getUserId() {
        return userId;
    }

    public String getEmail() {
        return email;
    }

    public String getRole() {
        return role;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public Long getEngineerId() {
        return engineerId;
    }

    /** Manager/Admin elevated tier (identical per brief). */
    public boolean isAdminOrManager() {
        return "ADMIN".equals(role) || "MANAGER".equals(role);
    }

    public boolean isDispatcher() {
        return "DISPATCHER".equals(role);
    }

    /** Dispatcher + Manager + Admin operational access. */
    public boolean isOperationalStaff() {
        return isDispatcher() || isAdminOrManager();
    }

    public boolean isTechnician() {
        return "TECHNICIAN".equals(role);
    }

    public boolean isCustomer() {
        return "CUSTOMER".equals(role);
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority("ROLE_" + role));
    }

    @Override
    public String getPassword() {
        return password;
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return enabled;
    }
}
