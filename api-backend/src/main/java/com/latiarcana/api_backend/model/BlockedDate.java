package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "blocked_dates")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BlockedDate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private LocalDate date;

    private String reason; // "Vacaciones", "Feriado", etc.
}
