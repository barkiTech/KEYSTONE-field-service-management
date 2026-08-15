package com.keystone.backend.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.keystone.backend.entity.Customer;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    Optional<Customer> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("""
            SELECT c FROM Customer c
            WHERE (:search IS NULL OR :search = '' OR
                   LOWER(c.companyName) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(c.contactPerson) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(c.email) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(c.phone, '')) LIKE LOWER(CONCAT('%', :search, '%')) OR
                   LOWER(COALESCE(c.address, '')) LIKE LOWER(CONCAT('%', :search, '%')))
            """)
    Page<Customer> search(@Param("search") String search, Pageable pageable);
}
