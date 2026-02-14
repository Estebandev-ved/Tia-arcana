package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "resources")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Resource {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title; // Ej: "Ritual de Luna Llena"

    private String fileUrl; // Link seguro al PDF o Video [cite: 30]

    @Enumerated(EnumType.STRING)
    private ResourceType type; // PDF, VIDEO, AUDIO

    private LocalDateTime uploadDate; // [cite: 30]

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user; // Si es nulo, es un recurso público (Lead Magnet) [cite: 30]
}