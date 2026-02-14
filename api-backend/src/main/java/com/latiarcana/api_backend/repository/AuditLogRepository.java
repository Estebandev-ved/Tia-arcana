package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByOrderId(Long orderId);

    List<AuditLog> findByEventDateBetween(LocalDateTime start, LocalDateTime end);

    List<AuditLog> findTop100ByOrderByEventDateDesc();
}
