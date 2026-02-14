package com.latiarcana.api_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.latiarcana.api_backend.model.ServiceEntity;

public interface ServiceRepository extends JpaRepository<ServiceEntity, Long> {
}
