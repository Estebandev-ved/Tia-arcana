package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "services")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServiceEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Ejemplo: "Dominio / Desespero"
    private String internalName;

    // Ejemplo: "Armonización de Relaciones"
    @Column(nullable = false)
    private String commercialName;

    @Column(columnDefinition = "TEXT")
    private String description;

    private BigDecimal price; // Usamos BigDecimal para precisión financiera

    @Column(length = 3)
    private String currency = "COP"; // Por defecto pesos colombianos
}