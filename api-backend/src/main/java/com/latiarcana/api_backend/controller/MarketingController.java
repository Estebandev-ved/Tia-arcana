package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/marketing")
public class MarketingController {

    @Autowired
    private EmailService emailService;

    // Endpoint para el formulario del Home
    @PostMapping("/lead-magnet")
    public ResponseEntity<String> claimRitual(@RequestParam String email) {
        // En un escenario real, aquí guardarías el email en una tabla 'Newsletter'
        String ritualUrl = "https://latiarcana.com/resources/ritual-inicio.pdf";

        emailService.sendLeadMagnet(email, ritualUrl);

        return ResponseEntity.ok("¡El ritual ha sido enviado a tu correo!");
    }
}