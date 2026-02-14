package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.service.ConfigurationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/configs")
public class ConfigController {

    @Autowired
    private ConfigurationService service;

    @PutMapping("/update")
    public ResponseEntity<Void> update(@RequestParam String key, @RequestParam String value) {
        service.updateConfig(key, value);
        return ResponseEntity.ok().build();
    }
}