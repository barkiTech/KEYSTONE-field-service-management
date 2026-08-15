package com.keystone.backend.service.impl;

import com.keystone.backend.dto.request.PartRequest;
import com.keystone.backend.dto.request.PartUsageRequest;
import com.keystone.backend.dto.request.TimeLogRequest;
import com.keystone.backend.dto.response.PartResponse;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.entity.Part;
import com.keystone.backend.entity.PartUsage;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.entity.TimeLog;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.exception.ResourceNotFoundException;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.PartRepository;
import com.keystone.backend.repository.PartUsageRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.TimeLogRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.PartsTimeService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PartsTimeServiceImpl implements PartsTimeService {

    private final PartRepository partRepository;
    private final PartUsageRepository partUsageRepository;
    private final TimeLogRepository timeLogRepository;
    private final ServiceRequestRepository serviceRequestRepository;
    private final EngineerRepository engineerRepository;

    public PartsTimeServiceImpl(
            PartRepository partRepository,
            PartUsageRepository partUsageRepository,
            TimeLogRepository timeLogRepository,
            ServiceRequestRepository serviceRequestRepository,
            EngineerRepository engineerRepository) {
        this.partRepository = partRepository;
        this.partUsageRepository = partUsageRepository;
        this.timeLogRepository = timeLogRepository;
        this.serviceRequestRepository = serviceRequestRepository;
        this.engineerRepository = engineerRepository;
    }

    @Override
    public List<PartResponse> listParts() {
        requireManager();
        return partRepository.findAll().stream().map(this::mapPart).collect(Collectors.toList());
    }

    @Override
    public PartResponse createPart(PartRequest request) {
        requireManager();
        if (partRepository.existsBySku(request.getSku())) {
            throw new RuntimeException("SKU already exists");
        }
        Part part = new Part();
        part.setSku(request.getSku());
        part.setName(request.getName());
        part.setQuantityOnHand(request.getQuantityOnHand());
        part.setUnitCost(request.getUnitCost());
        return mapPart(partRepository.save(part));
    }

    @Override
    public PartResponse updatePart(Long id, PartRequest request) {
        requireManager();
        Part part = partRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Part not found"));
        part.setSku(request.getSku());
        part.setName(request.getName());
        part.setQuantityOnHand(request.getQuantityOnHand());
        part.setUnitCost(request.getUnitCost());
        return mapPart(partRepository.save(part));
    }

    @Override
    @Transactional
    public PartResponse consumePart(Long workOrderId, PartUsageRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!(user.isAdminOrManager() || user.isTechnician())) {
            throw new AccessDeniedException("Access denied");
        }

        ServiceRequest wo = loadWorkOrderForConsumeOrTime(workOrderId);

        Part part = partRepository.findById(request.getPartId())
                .orElseThrow(() -> new ResourceNotFoundException("Part not found"));

        if (part.getQuantityOnHand() < request.getQuantity()) {
            throw new RuntimeException("Insufficient stock for part " + part.getSku());
        }

        part.setQuantityOnHand(part.getQuantityOnHand() - request.getQuantity());
        partRepository.save(part);

        PartUsage usage = new PartUsage();
        usage.setServiceRequest(wo);
        usage.setPart(part);
        usage.setQuantity(request.getQuantity());
        partUsageRepository.save(usage);

        return mapPart(part);
    }

    @Override
    @Transactional
    public void logTime(Long workOrderId, TimeLogRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();
        ServiceRequest wo = loadWorkOrderForConsumeOrTime(workOrderId);

        Engineer engineer;
        if (user.isTechnician()) {
            if (user.getEngineerId() == null) {
                throw new AccessDeniedException("Technician account is not linked to an engineer record");
            }
            engineer = engineerRepository.findById(user.getEngineerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Engineer not found"));
        } else if (user.isAdminOrManager() || user.isDispatcher()) {
            if (wo.getEngineer() == null) {
                throw new RuntimeException("Work order has no assigned engineer");
            }
            engineer = wo.getEngineer();
        } else {
            throw new AccessDeniedException("Access denied");
        }

        TimeLog log = new TimeLog();
        log.setServiceRequest(wo);
        log.setEngineer(engineer);
        log.setMinutes(request.getMinutes());
        log.setNote(request.getNote());
        timeLogRepository.save(log);
    }

    private ServiceRequest loadWorkOrderForConsumeOrTime(Long workOrderId) {
        UserPrincipal user = SecurityUtils.currentUser();
        if (user.isTechnician()) {
            if (user.getEngineerId() == null) {
                throw new AccessDeniedException("Technician account is not linked to an engineer record");
            }
            return serviceRequestRepository.findByIdAndEngineerId(workOrderId, user.getEngineerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
        }
        if (user.isAdminOrManager() || user.isDispatcher()) {
            return serviceRequestRepository.findById(workOrderId)
                    .orElseThrow(() -> new ResourceNotFoundException("Work order not found"));
        }
        throw new AccessDeniedException("Access denied");
    }

    private void requireManager() {
        if (!SecurityUtils.currentUser().isAdminOrManager()) {
            throw new AccessDeniedException("Access denied");
        }
    }

    private PartResponse mapPart(Part part) {
        PartResponse r = new PartResponse();
        r.setId(part.getId());
        r.setSku(part.getSku());
        r.setName(part.getName());
        r.setQuantityOnHand(part.getQuantityOnHand());
        r.setUnitCost(part.getUnitCost());
        return r;
    }
}
