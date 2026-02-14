package com.latiarcana.api_backend.repository;

import java.time.LocalDateTime;

import org.springframework.data.jpa.repository.JpaRepository;

import com.latiarcana.api_backend.model.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    // Útil para validar disponibilidad y evitar duplicados
    boolean existsByScheduledTime(LocalDateTime time);

    // Para buscar citas en un rango de tiempo (usado para recordatorios)
    java.util.List<Appointment> findByScheduledTimeBetween(LocalDateTime start, LocalDateTime end);
}