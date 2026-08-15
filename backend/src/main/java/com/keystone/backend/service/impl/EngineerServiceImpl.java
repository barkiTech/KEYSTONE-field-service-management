package com.keystone.backend.service.impl;

import com.keystone.backend.dto.request.EngineerRequest;
import com.keystone.backend.dto.response.EngineerResponse;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.EngineerService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EngineerServiceImpl implements EngineerService {

    private final EngineerRepository engineerRepository;

    public EngineerServiceImpl(EngineerRepository engineerRepository) {
        this.engineerRepository = engineerRepository;
    }

    @Override
    public EngineerResponse createEngineer(EngineerRequest request) {
        requireAdminOrManager();

        if (engineerRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Engineer already exists with this email");
        }

        Engineer engineer = new Engineer();
        engineer.setFirstName(request.getFirstName());
        engineer.setLastName(request.getLastName());
        engineer.setEmail(request.getEmail());
        engineer.setPhone(request.getPhone());
        engineer.setSpecialization(request.getSpecialization());

        return mapToResponse(engineerRepository.save(engineer));
    }

    @Override
    public List<EngineerResponse> getAllEngineers() {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isOperationalStaff()) {
            throw new AccessDeniedException("Access denied");
        }

        return engineerRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public EngineerResponse getEngineerById(Long id) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            Engineer engineer = engineerRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Engineer not found"));
            return mapToResponse(engineer);
        }

        if (user.isTechnician()) {
            if (user.getEngineerId() == null || !user.getEngineerId().equals(id)) {
                throw new AccessDeniedException("Access denied");
            }
            Engineer engineer = engineerRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Engineer not found"));
            return mapToResponse(engineer);
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public EngineerResponse updateEngineer(Long id, EngineerRequest request) {
        requireAdminOrManager();

        Engineer engineer = engineerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Engineer not found"));

        engineer.setFirstName(request.getFirstName());
        engineer.setLastName(request.getLastName());
        engineer.setEmail(request.getEmail());
        engineer.setPhone(request.getPhone());
        engineer.setSpecialization(request.getSpecialization());

        return mapToResponse(engineerRepository.save(engineer));
    }

    @Override
    public void deleteEngineer(Long id) {
        requireAdminOrManager();

        Engineer engineer = engineerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Engineer not found"));

        engineerRepository.delete(engineer);
    }

    private void requireAdminOrManager() {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isAdminOrManager()) {
            throw new AccessDeniedException("Access denied");
        }
    }

    private EngineerResponse mapToResponse(Engineer engineer) {

        EngineerResponse response = new EngineerResponse();

        response.setId(engineer.getId());
        response.setFirstName(engineer.getFirstName());
        response.setLastName(engineer.getLastName());
        response.setEmail(engineer.getEmail());
        response.setPhone(engineer.getPhone());
        response.setSpecialization(engineer.getSpecialization());

        return response;
    }
}
