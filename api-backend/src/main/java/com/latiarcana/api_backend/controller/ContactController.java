package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.dto.ContactRequest;
import com.latiarcana.api_backend.service.EmailService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/contact")
public class ContactController {

    @Autowired
    private EmailService emailService;

    @PostMapping
    public ResponseEntity<Map<String, String>> submitContactForm(@Valid @RequestBody ContactRequest request) {
        // Enviar email de notificación a la Tía Arcana
        String adminEmail = "contacto@latiarcana.com"; // Cambiar por el email real
        String subject = "Nuevo mensaje de contacto de " + request.getName();
        String body = String.format(
                "Has recibido un nuevo mensaje de contacto:\n\n" +
                        "Nombre: %s\n" +
                        "Email: %s\n" +
                        "Teléfono: %s\n\n" +
                        "Mensaje:\n%s",
                request.getName(),
                request.getEmail(),
                request.getPhone() != null ? request.getPhone() : "No proporcionado",
                request.getMessage());

        try {
            emailService.sendSimpleEmail(adminEmail, subject, body);
            return ResponseEntity.ok(Map.of(
                    "success", "true",
                    "message", "Mensaje enviado correctamente. Nos pondremos en contacto contigo pronto."));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of(
                    "success", "false",
                    "message", "Error al enviar el mensaje. Por favor intenta nuevamente."));
        }
    }
}
