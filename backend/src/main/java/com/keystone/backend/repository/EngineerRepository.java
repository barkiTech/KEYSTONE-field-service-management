package com.keystone.backend.repository;

import com.keystone.backend.entity.Engineer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EngineerRepository extends JpaRepository<Engineer, Long> {

    Optional<Engineer> findByEmail(String email);

    boolean existsByEmail(String email);

}