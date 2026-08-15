package com.keystone.backend.service;

import com.keystone.backend.dto.request.LoginRequest;
import com.keystone.backend.dto.request.RegisterRequest;
import com.keystone.backend.dto.response.LoginResponse;
import com.keystone.backend.dto.response.MeResponse;
import com.keystone.backend.dto.response.UserResponse;

public interface UserService {

    UserResponse register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

    MeResponse me();
}
