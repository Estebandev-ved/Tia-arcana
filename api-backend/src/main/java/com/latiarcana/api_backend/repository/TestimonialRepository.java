package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.Testimonial;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TestimonialRepository extends JpaRepository<Testimonial, Long> {
    // Solo para mostrar en el Home
    List<Testimonial> findByIsApprovedTrueOrderByCreatedAtDesc();

    // Count pending testimonials (not approved)
    Long countByIsApprovedFalse();
}