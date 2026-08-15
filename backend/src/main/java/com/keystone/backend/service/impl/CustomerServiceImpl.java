package com.keystone.backend.service.impl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.keystone.backend.dto.request.CustomerRequest;
import com.keystone.backend.dto.response.CustomerResponse;
import com.keystone.backend.entity.Customer;
import com.keystone.backend.exception.AccessDeniedException;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.security.SecurityUtils;
import com.keystone.backend.security.UserPrincipal;
import com.keystone.backend.service.CustomerService;

@Service
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerServiceImpl(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @Override
    public CustomerResponse createCustomer(CustomerRequest request) {
        requireOperationalStaff();

        if (customerRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Customer email already exists.");
        }

        Customer customer = new Customer();

        customer.setCompanyName(request.getCompanyName());
        customer.setContactPerson(request.getContactPerson());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());

        Customer saved = customerRepository.save(customer);

        return mapToResponse(saved);
    }

    @Override
    public List<CustomerResponse> getAllCustomers() {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            return customerRepository.findAll()
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            Customer customer = customerRepository.findById(user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Customer record not found"));
            return List.of(mapToResponse(customer));
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public Page<CustomerResponse> searchCustomers(String search, Pageable pageable) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isOperationalStaff()) {
            return customerRepository.search(search, pageable).map(this::mapToResponse);
        }

        if (user.isCustomer()) {
            if (user.getCustomerId() == null) {
                throw new AccessDeniedException("Customer account is not linked to a customer record");
            }
            Customer customer = customerRepository.findById(user.getCustomerId())
                    .orElseThrow(() -> new AccessDeniedException("Customer record not found"));
            CustomerResponse mapped = mapToResponse(customer);
            if (search != null && !search.isBlank()) {
                String q = search.toLowerCase();
                boolean match = mapped.getCompanyName().toLowerCase().contains(q)
                        || mapped.getContactPerson().toLowerCase().contains(q)
                        || mapped.getEmail().toLowerCase().contains(q);
                if (!match) {
                    return Page.empty(pageable);
                }
            }
            return new PageImpl<>(List.of(mapped), pageable, 1);
        }

        throw new AccessDeniedException("Access denied");
    }

    @Override
    public CustomerResponse getCustomerById(Long id) {
        UserPrincipal user = SecurityUtils.currentUser();

        if (user.isCustomer()) {
            if (user.getCustomerId() == null || !user.getCustomerId().equals(id)) {
                throw new AccessDeniedException("Access denied");
            }
        } else if (!user.isOperationalStaff()) {
            throw new AccessDeniedException("Access denied");
        }

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        return mapToResponse(customer);
    }

    @Override
    public CustomerResponse updateCustomer(Long id, CustomerRequest request) {
        requireOperationalStaff();

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        customer.setCompanyName(request.getCompanyName());
        customer.setContactPerson(request.getContactPerson());
        customer.setEmail(request.getEmail());
        customer.setPhone(request.getPhone());
        customer.setAddress(request.getAddress());

        return mapToResponse(customerRepository.save(customer));
    }

    @Override
    public void deleteCustomer(Long id) {
        requireAdminOrManager();
        customerRepository.deleteById(id);
    }

    private void requireOperationalStaff() {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isOperationalStaff()) {
            throw new AccessDeniedException("Access denied");
        }
    }

    private void requireAdminOrManager() {
        UserPrincipal user = SecurityUtils.currentUser();
        if (!user.isAdminOrManager()) {
            throw new AccessDeniedException("Access denied");
        }
    }

    private CustomerResponse mapToResponse(Customer customer) {

        CustomerResponse response = new CustomerResponse();

        response.setId(customer.getId());
        response.setCompanyName(customer.getCompanyName());
        response.setContactPerson(customer.getContactPerson());
        response.setEmail(customer.getEmail());
        response.setPhone(customer.getPhone());
        response.setAddress(customer.getAddress());

        return response;
    }
}
