package com.latiarcana.api_backend.dto;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * DTO para recibir peticiones de creación de citas desde el frontend
 */
@Data
public class AppointmentRequest {
    private Long serviceId;
    private String clientName;
    private String clientEmail;
    private String appointmentDate; // Viene como String desde el frontend (ISO format)
    private boolean includeRecording;

    /**
     * Convierte el appointmentDate (String ISO) a LocalDateTime
     */
    public LocalDateTime getScheduledTime() {
        return LocalDateTime.parse(appointmentDate);
    }
}
