package com.keystone.backend.service;

import com.keystone.backend.dto.request.EngineerRequest;
import com.keystone.backend.dto.response.EngineerResponse;

import java.util.List;

public interface EngineerService {

    EngineerResponse createEngineer(EngineerRequest request);

    List<EngineerResponse> getAllEngineers();

    EngineerResponse getEngineerById(Long id);

    EngineerResponse updateEngineer(Long id, EngineerRequest request);

    void deleteEngineer(Long id);
}