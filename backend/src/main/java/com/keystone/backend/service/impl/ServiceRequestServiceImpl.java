package com.keystone.backend.service.impl;

import com.keystone.backend.domain.WorkOrderStatus;
import com.keystone.backend.dto.request.AssignEngineerRequest;
import com.keystone.backend.dto.request.ServiceRequestRequest;
import com.keystone.backend.dto.request.StatusTransitionRequest;
import com.keystone.backend.dto.request.WorkOrderListFilter;
import com.keystone.backend.dto.response.ServiceRequestResponse;
import com.keystone.backend.dto.response.WorkOrderStatusHistoryResponse;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.entity.ServiceRequest;
import com.keystone.backend.entity.Site;
import com.keystone.backend.entity.WorkOrderStatusHistory;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.exception.IllegalTransitionException;
import com.keystone.backend.exception.ResourceNotFoundException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.PartUsageRepository;
import com.keystone.backend.repository.ServiceRequestRepository;
import com.keystone.backend.repository.ServiceRequestSpecs;
import com.keystone.backend.repository.SiteRepository;
import com.keystone.backend.repository.TimeLogRepository;
import com.keystone.backend.repository.WorkOrderStatusHistoryRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.EmailService;
import com.keystone.backend.service.ServiceRequestService;
import com.keystone.backend.service.SlaCalculator;
import com.keystone.backend.util.WorkOrderListFilterMatcher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Work-order lifecycle and RBAC.
 * DISPATCHER/MANAGER/ADMIN: operational access.
 * MANAGER/ADMIN: CLOSE/CANCEL/delete.
 * TECHNICIAN: assigned WOs; start/hold/complete via transition.
 * CUSTOMER: own customer WOs.
 */
@Service
public class ServiceRequestServiceImpl implements ServiceRequestService {

    private final ServiceRequestRepository serviceRequestRepository;
    private final CustomerRepository customerRepository;
    private final SiteRepository siteRepository;
    private final EngineerRepository engineerRepository;
    private final WorkOrderStatusHistoryRepository historyRepository;
    private final PartUsageRepository partUsageRepository;
    private final TimeLogRepository timeLogRepository;
    private final EmailService emailService;
    private final SlaCalculator slaCalculator;

    public ServiceRequestServiceImpl(
            ServiceRequestRepository serviceRequestRepository,
            CustomerRepository customerRepository,
            SiteRepository siteRepository,
            EngineerRepository engineerRepository,
            WorkOrderStatusHistoryRepository historyRepository,
            PartUsageRepository partUsageRepository,
            TimeLogRepository timeLogRepository,
            EmailService emailService,
            SlaCalculator slaCalculator) {

        this.serviceRequestRepository = serviceRequestRepository;
        this.customerRepository = customerRepository;
        this.siteRepository = siteRepository;
        this.engineerRepository = engineerRepository;
        this.historyRepository = historyRepository;
        this.partUsageRepository = partUsageRepository;
        this.timeLogRepository = timeLogRepository;
        this.emailService = emailService;
        this.slaCalculator = slaCalculator;
    }

    @Override
    @Transactional
    public ServiceRequestResponse createServiceRequest(ServiceRequestRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();

        Long customerId;
        Long engineerId = null;

        if (user.isOperationalStaff()) {
            if (request.getCustomerId() == null) {
                throw new RuntimeException("Customer is required");
            }
            customerId = request.getCustomerId();
            engineerId = request.getEngineerId();
        } else if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            customerId = user.getCustomerId();
        } else {
            throw new AccessDeniedException("Access denied");
        }

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        Site site = resolveSiteForCustomer(request.getSiteId(), customer.getId());

        ServiceRequest serviceRequest = new ServiceRequest();
        serviceRequest.setTitle(request.getTitle());
        serviceRequest.setDescription(request.getDescription());
        serviceRequest.setPriority(request.getPriority());
        serviceRequest.setStatus(WorkOrderStatus.NEW.name());
        serviceRequest.setCustomer(customer);
        serviceRequest.setSite(site);
        serviceRequest.setSlaDueAt(slaCalculator.calculateDueAt(request.getPriority(), Instant.now()));
        serviceRequest.setSlaBreached(false);

        Engineer engineer = resolveEngineer(engineerId);
        serviceRequest.setEngineer(engineer);

        ServiceRequest saved = serviceRequestRepository.save(serviceRequest);
        saved.setCode(formatCode(saved.getId()));
        saved = serviceRequestRepository.save(saved);

        recordHistory(saved, null, WorkOrderStatus.NEW.name(), user.getUserId(), "Work order created");

        if (engineer != null) {
            applyTransition(saved, WorkOrderStatus.ASSIGNED, user, "Assigned on create");
            saved = serviceRequestRepository.save(saved);
        }

        return mapToResponse(saved);
    }

    @Override
    public List<ServiceRequestResponse> getAllServiceRequests() {
        return getServiceRequests(Pageable.unpaged()).getContent();
    }

    @Override
    public Page<ServiceRequestResponse> getServiceRequests(Pageable pageable) {
        return getServiceRequests(pageable, new WorkOrderListFilter());
    }

    @Override
    public Page<ServiceRequestResponse> getServiceRequests(Pageable pageable, WorkOrderListFilter filter) {
        UserPrincipal user = SecurityUtils.currentUser();
        WorkOrderListFilter f = filter != null ? filter : new WorkOrderListFilter();

        if (user.isOperationalStaff()) {
            Specification<ServiceRequest> spec = ServiceRequestSpecs.withFilters(
                    f.getSearch(), f.getStatus(), f.getPriority(), f.getCustomerId(), f.getEngineerId());
            return serviceRequestRepository.findAll(spec, pageable).map(this::mapToResponse);
        }

        if (user.isTechnician()) {
            if (user.getEngineerId() == null) {
                throw new AccessDeniedException("Technician account is not linked to an engineer record");
            }
            Long forcedEngineerId = user.getEngineerId();
            List<ServiceRequestResponse> all = serviceRequestRepository.findByEngineerId(forcedEngineerId)
                    .stream()
                    .filter(sr -> WorkOrderListFilterMatcher.matches(
                            sr, f.getSearch(), f.getStatus(), f.getPriority(), f.getCustomerId(), forcedEngineerId))
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
            return toPage(all, pageable);
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            Long forcedCustomerId = user.getCustomerId();
            List<ServiceRequestResponse> all = serviceRequestRepository.findByCustomerId(forcedCustomerId)
                    .stream()
                    .filter(sr -> WorkOrderListFilterMatcher.matches(
                            sr, f.getSearch(), f.getStatus(), f.getPriority(), forcedCustomerId, f.getEngineerId()))
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
            return toPage(all, pageable);
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public ServiceRequestResponse getServiceRequestById(Long id) {
        return mapToResponse(loadAuthorized(id));
    }

    @Override
    @Transactional
    public ServiceRequestResponse updateServiceRequest(Long id, ServiceRequestRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();
        ServiceRequest serviceRequest = loadAuthorized(id);

        if (WorkOrderStatus.fromString(serviceRequest.getStatus()).isTerminal()) {
            throw new IllegalTransitionException("Terminal work orders cannot be edited");
        }

        if (user.isOperationalStaff()) {
            Customer customer = customerRepository.findById(request.getCustomerId())
                    .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
            Site site = resolveSiteForCustomer(request.getSiteId(), customer.getId());

            serviceRequest.setTitle(request.getTitle());
            serviceRequest.setDescription(request.getDescription());
            serviceRequest.setPriority(request.getPriority());
            serviceRequest.setCustomer(customer);
            serviceRequest.setSite(site);
            if (serviceRequest.getSlaDueAt() == null) {
                serviceRequest.setSlaDueAt(slaCalculator.calculateDueAt(request.getPriority(), Instant.now()));
            }
            // Status changes must go through transitionStatus / assignEngineer
            return mapToResponse(serviceRequestRepository.save(serviceRequest));
        }

        if (user.isTechnician()) {
            serviceRequest.setTitle(request.getTitle());
            serviceRequest.setDescription(request.getDescription());
            // Priority/status/assignment not freely mutable
            return mapToResponse(serviceRequestRepository.save(serviceRequest));
        }

        if (user.isCustomer()) {
            Site site = resolveSiteForCustomer(request.getSiteId(), user.getCustomerId());
            serviceRequest.setTitle(request.getTitle());
            serviceRequest.setDescription(request.getDescription());
            serviceRequest.setPriority(request.getPriority());
            serviceRequest.setSite(site);
            return mapToResponse(serviceRequestRepository.save(serviceRequest));
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    @Transactional
    public void deleteServiceRequest(Long id) {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isAdminOrManager()) {
            throw new AccessDeniedException("Access denied");
        }
        if (!serviceRequestRepository.existsById(id)) {
            throw new ResourceNotFoundException("Service Request not found");
        }
        serviceRequestRepository.deleteById(id);
    }

    @Override
    @Transactional
    public ServiceRequestResponse assignEngineer(
            Long serviceRequestId,
            AssignEngineerRequest request) {

        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isOperationalStaff()) {
            throw new AccessDeniedException("Access denied");
        }

        ServiceRequest serviceRequest = serviceRequestRepository.findById(serviceRequestId)
                .orElseThrow(() -> new ResourceNotFoundException("Service Request not found"));

        WorkOrderStatus current = WorkOrderStatus.fromString(serviceRequest.getStatus());
        if (current.isTerminal()) {
            throw new IllegalTransitionException("Cannot assign engineer on terminal work order");
        }

        Engineer engineer = engineerRepository.findById(request.getEngineerId())
                .orElseThrow(() -> new ResourceNotFoundException("Engineer not found"));

        serviceRequest.setEngineer(engineer);

        if (current == WorkOrderStatus.NEW || current == WorkOrderStatus.ASSIGNED) {
            applyTransition(serviceRequest, WorkOrderStatus.ASSIGNED, user, "Engineer assigned");
        } else if (current == WorkOrderStatus.ASSIGNED) {
            recordHistory(serviceRequest, current.name(), WorkOrderStatus.ASSIGNED.name(),
                    user.getUserId(), "Engineer reassigned");
        } else {
            // Reassignment from other non-terminal states keeps status but logs
            recordHistory(serviceRequest, current.name(), current.name(),
                    user.getUserId(), "Engineer reassigned while " + current.name());
        }

        ServiceRequest savedRequest = serviceRequestRepository.save(serviceRequest);

        try {
            emailService.sendEmail(
                    engineer.getEmail(),
                    "New Work Order Assigned",
                    "Hello " + engineer.getFirstName() + ",\n\n"
                            + "A work order has been assigned to you.\n\n"
                            + "Code: " + savedRequest.getCode() + "\n"
                            + "Title: " + savedRequest.getTitle() + "\n"
                            + "Priority: " + savedRequest.getPriority() + "\n"
                            + "Status: " + savedRequest.getStatus() + "\n\n"
                            + "Regards,\nKEYSTONE"
            );
        } catch (Exception ignored) {
            // Preserve assignment even if email fails
        }

        return mapToResponse(savedRequest);
    }

    @Override
    @Transactional
    public ServiceRequestResponse transitionStatus(Long id, StatusTransitionRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();
        ServiceRequest serviceRequest = loadAuthorized(id);
        WorkOrderStatus target = WorkOrderStatus.fromString(request.getStatus());

        assertTransitionPermission(user, serviceRequest, target);
        applyTransition(serviceRequest, target, user, request.getNote());
        return mapToResponse(serviceRequestRepository.save(serviceRequest));
    }

    @Override
    public List<WorkOrderStatusHistoryResponse> getStatusHistory(Long id) {
        loadAuthorized(id);
        return historyRepository.findByServiceRequestIdOrderByChangedAtAsc(id)
                .stream()
                .map(this::mapHistory)
                .collect(Collectors.toList());
    }

    private void assertTransitionPermission(
            UserPrincipal user,
            ServiceRequest serviceRequest,
            WorkOrderStatus target) {

        if (target == WorkOrderStatus.CLOSED || target == WorkOrderStatus.CANCELLED) {
            if (!user.isAdminOrManager()) {
                throw new AccessDeniedException("Only Manager/Admin can close or cancel");
            }
            return;
        }

        if (user.isTechnician()) {
            if (target != WorkOrderStatus.IN_PROGRESS
                    && target != WorkOrderStatus.ON_HOLD
                    && target != WorkOrderStatus.COMPLETED) {
                throw new AccessDeniedException("Technician cannot apply this transition");
            }
            return;
        }

        if (user.isOperationalStaff()) {
            if (target == WorkOrderStatus.ASSIGNED || target == WorkOrderStatus.NEW) {
                return;
            }
            if (user.isAdminOrManager()) {
                return;
            }
            // Dispatcher: assign/reassign path and non-close transitions for board
            if (target == WorkOrderStatus.IN_PROGRESS
                    || target == WorkOrderStatus.ON_HOLD
                    || target == WorkOrderStatus.COMPLETED) {
                return;
            }
            throw new AccessDeniedException("Dispatcher cannot apply this transition");
        }

        if (user.isCustomer()) {
            throw new AccessDeniedException("Customers cannot change work-order status");
        }

        throw new AccessDeniedException("Access denied");
    }

    private void applyTransition(
            ServiceRequest serviceRequest,
            WorkOrderStatus target,
            UserPrincipal user,
            String note) {

        WorkOrderStatus current = WorkOrderStatus.fromString(serviceRequest.getStatus());
        if (current == target) {
            return;
        }
        if (!current.canTransitionTo(target)) {
            throw new IllegalTransitionException(
                    "Illegal transition from " + current + " to " + target);
        }

        // Unassign path ASSIGNED -> NEW
        if (current == WorkOrderStatus.ASSIGNED && target == WorkOrderStatus.NEW) {
            if (!user.isOperationalStaff()) {
                throw new AccessDeniedException("Only operational staff can unassign");
            }
            serviceRequest.setEngineer(null);
        }

        if (target == WorkOrderStatus.ASSIGNED && serviceRequest.getEngineer() == null) {
            throw new IllegalTransitionException("Cannot move to ASSIGNED without an engineer");
        }

        recordHistory(serviceRequest, current.name(), target.name(), user.getUserId(), note);
        serviceRequest.setStatus(target.name());
    }

    private void recordHistory(
            ServiceRequest serviceRequest,
            String from,
            String to,
            Long userId,
            String note) {

        WorkOrderStatusHistory history = new WorkOrderStatusHistory();
        history.setServiceRequest(serviceRequest);
        history.setFromStatus(from);
        history.setToStatus(to);
        history.setChangedByUserId(userId);
        history.setChangedAt(Instant.now());
        history.setNote(note);
        historyRepository.save(history);
    }

    private ServiceRequest loadAuthorized(Long id) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            return serviceRequestRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Service Request not found"));
        }

        if (user.isTechnician()) {
            if (user.getEngineerId() == null) {
                throw new AccessDeniedException("Technician account is not linked to an engineer record");
            }
            return serviceRequestRepository.findByIdAndEngineerId(id, user.getEngineerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            return serviceRequestRepository.findByIdAndCustomerId(id, user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
        }

        throw new AccessDeniedException("Access denied");
    }

    private Site resolveSiteForCustomer(Long siteId, Long customerId) {
        if (siteId == null) {
            throw new RuntimeException("Site is required");
        }

        Site site = siteRepository.findById(siteId)
                .orElseThrow(() -> new ResourceNotFoundException("Site not found"));

        if (!site.getCustomer().getId().equals(customerId)) {
            throw new RuntimeException("Site does not belong to the selected customer");
        }

        return site;
    }

    private Engineer resolveEngineer(Long engineerId) {
        if (engineerId == null) {
            return null;
        }
        return engineerRepository.findById(engineerId)
                .orElseThrow(() -> new ResourceNotFoundException("Engineer not found"));
    }

    private String formatCode(Long id) {
        return String.format("WO-%06d", id);
    }

    private Page<ServiceRequestResponse> toPage(List<ServiceRequestResponse> all, Pageable pageable) {
        if (pageable.isUnpaged()) {
            return new PageImpl<>(all);
        }
        int start = (int) pageable.getOffset();
        int end = Math.min(start + pageable.getPageSize(), all.size());
        List<ServiceRequestResponse> content = start > all.size() ? List.of() : all.subList(start, end);
        return new PageImpl<>(content, pageable, all.size());
    }

    private WorkOrderStatusHistoryResponse mapHistory(WorkOrderStatusHistory h) {
        WorkOrderStatusHistoryResponse r = new WorkOrderStatusHistoryResponse();
        r.setId(h.getId());
        r.setWorkOrderId(h.getServiceRequest().getId());
        r.setFromStatus(h.getFromStatus());
        r.setToStatus(h.getToStatus());
        r.setChangedByUserId(h.getChangedByUserId());
        r.setChangedAt(h.getChangedAt());
        r.setNote(h.getNote());
        return r;
    }

    private ServiceRequestResponse mapToResponse(ServiceRequest serviceRequest) {
        ServiceRequestResponse response = new ServiceRequestResponse();
        response.setId(serviceRequest.getId());
        response.setCode(serviceRequest.getCode());
        response.setTitle(serviceRequest.getTitle());
        response.setDescription(serviceRequest.getDescription());
        response.setPriority(serviceRequest.getPriority());
        response.setStatus(serviceRequest.getStatus());
        response.setSlaDueAt(serviceRequest.getSlaDueAt());
        response.setSlaBreached(serviceRequest.isSlaBreached());

        Instant now = Instant.now();
        WorkOrderStatus status = WorkOrderStatus.fromString(serviceRequest.getStatus());
        boolean overdue = slaCalculator.isBreached(serviceRequest.getSlaDueAt(), status, now)
                || serviceRequest.isSlaBreached();
        response.setOverdue(overdue);

        boolean atRisk = serviceRequest.isSlaAtRisk()
                || slaCalculator.isAtRisk(serviceRequest.getSlaDueAt(), status, now);
        if (overdue) {
            atRisk = false;
        }
        response.setSlaAtRisk(atRisk);

        BigDecimal partsCost = partUsageRepository.sumPartsCostByWorkOrderId(serviceRequest.getId());
        Long labourMinutes = timeLogRepository.sumLabourMinutesByWorkOrderId(serviceRequest.getId());
        response.setTotalPartsCost(partsCost != null ? partsCost : BigDecimal.ZERO);
        response.setTotalLabourMinutes(labourMinutes != null ? labourMinutes : 0L);

        response.setCustomerId(serviceRequest.getCustomer().getId());
        response.setCustomerName(serviceRequest.getCustomer().getCompanyName());

        if (serviceRequest.getSite() != null) {
            response.setSiteId(serviceRequest.getSite().getId());
            response.setSiteName(serviceRequest.getSite().getSiteName());
        }

        if (serviceRequest.getEngineer() != null) {
            response.setEngineerId(serviceRequest.getEngineer().getId());
            response.setEngineerName(
                    serviceRequest.getEngineer().getFirstName() + " "
                            + serviceRequest.getEngineer().getLastName());
        }

        return response;
    }
}
