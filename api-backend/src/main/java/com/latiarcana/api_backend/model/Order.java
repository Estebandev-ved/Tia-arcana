package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "service_id", nullable = false)
    private ServiceEntity service;

    private String clientEmail; // Para el Lead Magnet y notificaciones

    private String clientName;

    private LocalDateTime createdAt;

    @Column(name = "scheduled_time")
    private LocalDateTime scheduledTime; // Fecha y hora de la cita

    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PENDING; // Estado inicial

    private String paymentGatewayId; // ID que devuelve Stripe/PayU

    // Campo de Upselling: ¿Desea grabación?
    private boolean sessionRecorded = false;

    private Double discountAmount = 0.0;
    private String appliedCouponCode;
    private Double finalPrice;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }
}
