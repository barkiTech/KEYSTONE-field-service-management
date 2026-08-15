package com.keystone.backend.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.keystone.backend.dto.request.SiteRequest;
import com.keystone.backend.dto.response.SiteResponse;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Site;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.SiteRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.SiteService;

@Service
public class SiteServiceImpl implements SiteService {

    private final SiteRepository siteRepository;
    private final CustomerRepository customerRepository;

    public SiteServiceImpl(
            SiteRepository siteRepository,
            CustomerRepository customerRepository) {

        this.siteRepository = siteRepository;
        this.customerRepository = customerRepository;
    }

    @Override
    public SiteResponse createSite(SiteRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();

        Long customerId;
        if (user.isOperationalStaff()) {
            if (request.getCustomerId() == null) {
                throw new RuntimeException("Customer is required");
            }
            customerId = request.getCustomerId();
        } else if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            // Never trust body customerId for CUSTOMER
            customerId = user.getCustomerId();
        } else {
            throw new AccessDeniedException("Access denied");
        }

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        Site site = new Site();

        site.setCustomer(customer);
        site.setSiteName(request.getSiteName());
        site.setAddress(request.getAddress());
        site.setCity(request.getCity());
        site.setState(request.getState());
        site.setPincode(request.getPincode());

        return mapToResponse(siteRepository.save(site));
    }

    @Override
    public List<SiteResponse> getAllSites() {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            return siteRepository.findAll()
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            return siteRepository.findByCustomerId(user.getCustomerId())
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public Page<SiteResponse> searchSites(String search, Long customerId, Pageable pageable) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            return siteRepository.search(search, customerId, pageable).map(this::mapToResponse);
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            return siteRepository
                    .searchForCustomer(user.getCustomerId(), search, pageable)
                    .map(this::mapToResponse);
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public SiteResponse getSiteById(Long id) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            Site site = siteRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Site not found"));
            return mapToResponse(site);
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            Site site = siteRepository.findByIdAndCustomerId(id, user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
            return mapToResponse(site);
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public SiteResponse updateSite(Long id, SiteRequest request) {
        UserPrincipal user = SecurityUtils.currentUser();

        Site site;
        Long customerId;

        if (user.isOperationalStaff()) {
            site = siteRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Site not found"));
            if (request.getCustomerId() == null) {
                throw new RuntimeException("Customer is required");
            }
            customerId = request.getCustomerId();
        } else if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            site = siteRepository.findByIdAndCustomerId(id, user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
            // Never trust body customerId for CUSTOMER
            customerId = user.getCustomerId();
        } else {
            throw new AccessDeniedException("Access denied");
        }

        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        site.setCustomer(customer);
        site.setSiteName(request.getSiteName());
        site.setAddress(request.getAddress());
        site.setCity(request.getCity());
        site.setState(request.getState());
        site.setPincode(request.getPincode());

        return mapToResponse(siteRepository.save(site));
    }

    @Override
    public void deleteSite(Long id) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            siteRepository.deleteById(id);
            return;
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            Site site = siteRepository.findByIdAndCustomerId(id, user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Access denied"));
            siteRepository.delete(site);
            return;
        }

        throw new AccessDeniedException("Access denied");
    }

    private SiteResponse mapToResponse(Site site) {

        SiteResponse response = new SiteResponse();

        response.setId(site.getId());
        response.setCustomerId(site.getCustomer().getId());
        response.setCustomerName(site.getCustomer().getCompanyName());
        response.setSiteName(site.getSiteName());
        response.setAddress(site.getAddress());
        response.setCity(site.getCity());
        response.setState(site.getState());
        response.setPincode(site.getPincode());

        return response;
    }
}
