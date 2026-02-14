package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.Configuration;
import com.latiarcana.api_backend.repository.ConfigurationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ConfigurationService {

    @Autowired
    private ConfigurationRepository repository;

    // Obtener la tasa de cambio para los cálculos de la web
    public double getUsdExchangeRate() {
        return repository.findById("tasa_cambio_usd")
                .map(config -> Double.parseDouble(config.getValue()))
                .orElse(3950.0); // Valor por defecto si no existe en BD
    }

    // Método para que la Tía Ash actualice cualquier valor
    public void updateConfig(String key, String value) {
        Configuration config = new Configuration(key, value);
        repository.save(config);
    }
}