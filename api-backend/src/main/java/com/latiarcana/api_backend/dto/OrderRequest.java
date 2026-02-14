package com.latiarcana.api_backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class OrderRequest {

    @NotNull(message = "El ID del servicio es requerido")
    private Long serviceId;

    @NotBlank(message = "El email del cliente es requerido")
    @Email(message = "El formato del email es inválido")
    private String clientEmail;

    @NotBlank(message = "El nombre del cliente es requerido")
    private String clientName;

    @NotNull(message = "La fecha y hora de la sesión es requerida")
    private LocalDateTime selectedTime;

    private boolean wantRecording; // El Upselling de $15.000 COP
}
