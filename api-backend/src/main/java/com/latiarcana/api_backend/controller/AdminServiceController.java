package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.model.ServiceEntity;
import com.latiarcana.api_backend.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/services")
public class AdminServiceController {

    @Autowired
    private ServiceRepository repository;

    // Obtener todos para que la Tía los vea en una tabla
    @GetMapping
    public List<ServiceEntity> getAll() {
        return repository.findAll();
    }

    // AGREGAR NUEVO: Aquí es donde ella puede poner más servicios a futuro
    @PostMapping
    public ResponseEntity<ServiceEntity> create(@RequestBody ServiceEntity service) {
        return ResponseEntity.ok(repository.save(service));
    }

    // EDITAR: Por si quiere cambiar el precio o el nombre comercial
    @PutMapping("/{id}")
    public ResponseEntity<ServiceEntity> update(@PathVariable Long id, @RequestBody ServiceEntity details) {
        ServiceEntity service = repository.findById(id).orElseThrow();
        service.setCommercialName(details.getCommercialName());
        service.setInternalName(details.getInternalName());
        service.setPrice(details.getPrice());
        service.setDescription(details.getDescription());
        return ResponseEntity.ok(repository.save(service));
    }

    // ELIMINAR: Por si deja de ofrecer algún servicio
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}