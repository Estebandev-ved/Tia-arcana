package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "testimonials")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Testimonial {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String clientName; // Puede ser "Anónimo" [cite: 19]

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    private boolean isApproved = false; // Estado inicial: oculto

    private LocalDateTime createdAt = LocalDateTime.now();
}