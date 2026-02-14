package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.Resource;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ResourceRepository extends JpaRepository<Resource, Long> {
    // Recursos privados de un usuario específico
    List<Resource> findByUserId(Long userId);

    // Recursos públicos (Lead Magnets) donde user es null
    List<Resource> findByUserIsNull();
}
