package com.keystone.backend.dto.response;

public class LoginResponse {

    private String token;
    private String role;
    private Long userId;
    private Long customerId;
    private Long engineerId;
    private String message;

    public LoginResponse() {
    }

    public LoginResponse(
            String token,
            String role,
            Long userId,
            Long customerId,
            Long engineerId,
            String message) {
        this.token = token;
        this.role = role;
        this.userId = userId;
        this.customerId = customerId;
        this.engineerId = engineerId;
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public Long getEngineerId() {
        return engineerId;
    }

    public void setEngineerId(Long engineerId) {
        this.engineerId = engineerId;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
