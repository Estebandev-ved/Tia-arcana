package com.latiarcana.api_backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "configurations")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Configuration {
    @Id
    @Column(name = "config_key") // Ej: 'tasa_cambio_usd'
    private String key;

    @Column(name = "config_value") // Ej: '3950'
    private String value;
}