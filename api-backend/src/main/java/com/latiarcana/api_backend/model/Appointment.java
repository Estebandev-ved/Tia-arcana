package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "order_id", nullable = false)
    private Order order; // Una cita nace de una orden pagada

    @Column(nullable = false)
    private LocalDateTime scheduledTime; // Fecha y hora elegida por el cliente [cite: 10]

    private String meetingLink; // El link de Zoom o WhatsApp [cite: 16]

    private boolean attended = false; // Para controlar el NO_SHOW [cite: 39]

    @Column(columnDefinition = "TEXT")
    private String sessionSummary; // Resumen que el cliente verá en su área privada
}