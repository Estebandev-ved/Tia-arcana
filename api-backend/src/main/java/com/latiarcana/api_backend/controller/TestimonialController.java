package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.model.Testimonial;
import com.latiarcana.api_backend.service.TestimonialService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/testimonials")
public class TestimonialController {

    @Autowired
    private TestimonialService service;

    // PUBLICO: El cliente escribe su testimonio
    @PostMapping
    public ResponseEntity<Testimonial> post(@RequestBody Testimonial testimonial) {
        return ResponseEntity.ok(service.createTestimonial(testimonial));
    }

    // PUBLICO: Lo que se ve en el Home
    @GetMapping("/active")
    public List<Testimonial> getActive() {
        return service.getApprovedForHome();
    }

    // PRIVADO (DASHBOARD): Tía Ash aprueba el comentario
    @PutMapping("/{id}/approve")
    public ResponseEntity<Void> approve(@PathVariable Long id) {
        service.approveTestimonial(id);
        return ResponseEntity.ok().build();
    }

    // PRIVADO (DASHBOARD): Tía Ash borra el comentario
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.deleteTestimonial(id);
        return ResponseEntity.noContent().build();
    }

    // ADMIN: Obtener todos los testimonios (incluidos pendientes)
    @GetMapping("/admin/all")
    public List<Testimonial> getAllForAdmin() {
        return service.getAllTestimonials();
    }
}
