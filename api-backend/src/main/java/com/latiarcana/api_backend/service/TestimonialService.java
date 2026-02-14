package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.Testimonial;
import com.latiarcana.api_backend.repository.TestimonialRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TestimonialService {

    @Autowired
    private TestimonialRepository repository;

    // El cliente publica (is_approved = false por defecto) [cite: 20]
    public Testimonial createTestimonial(Testimonial testimonial) {
        if (testimonial.getClientName() == null || testimonial.getClientName().isEmpty()) {
            testimonial.setClientName("Anónimo");
        }
        return repository.save(testimonial);
    }

    // Acción de la Tía: Aprobar
    public void approveTestimonial(Long id) {
        Testimonial t = repository.findById(id).orElseThrow();
        t.setApproved(true);
        repository.save(t);
    }

    // Acción de la Tía: Eliminar
    public void deleteTestimonial(Long id) {
        repository.deleteById(id);
    }

    public List<Testimonial> getApprovedForHome() {
        return repository.findByIsApprovedTrueOrderByCreatedAtDesc();
    }

    // Para el panel de admin: todos los testimonios (aprobados y pendientes)
    public List<Testimonial> getAllTestimonials() {
        return repository.findAll();
    }
}
