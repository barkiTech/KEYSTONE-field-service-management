package com.keystone.backend.service;

import com.keystone.backend.dto.request.AdminUserRequest;
import com.keystone.backend.dto.response.UserResponse;

import java.util.List;

public interface AdminUserService {

    List<UserResponse> listUsers();

    UserResponse getUser(Long id);

    UserResponse createUser(AdminUserRequest request);

    UserResponse updateUser(Long id, AdminUserRequest request);

    UserResponse setEnabled(Long id, boolean enabled);
}
