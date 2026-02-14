package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.Configuration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConfigurationRepository extends JpaRepository<Configuration, String> {
}