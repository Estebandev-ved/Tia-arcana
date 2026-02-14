package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "coupons")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Coupon {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String code; // Ej: "MISTICO10" [cite: 27]

    private Double discountPercent; // Porcentaje de descuento [cite: 27]

    private LocalDateTime expirationDate; // Fecha de validez [cite: 27]

    private Boolean active = true; // [cite: 27]
}