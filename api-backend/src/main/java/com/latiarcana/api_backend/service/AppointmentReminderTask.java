package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.Appointment;
import com.latiarcana.api_backend.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.util.List;

@Component
public class AppointmentReminderTask {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private EmailService emailService;

    // Se ejecuta cada 15 minutos
    @Scheduled(fixedRate = 900000)
    public void sendReminders() {
        // Buscamos citas que ocurran exactamente en la próxima hora
        LocalDateTime windowStart = LocalDateTime.now().plusMinutes(45);
        LocalDateTime windowEnd = LocalDateTime.now().plusHours(1).plusMinutes(15);

        List<Appointment> upcoming = appointmentRepository.findByScheduledTimeBetween(windowStart, windowEnd);

        for (Appointment appt : upcoming) {
            // Evitamos enviar el correo dos veces si ya se envió
            emailService.sendReminderEmail(
                    appt.getOrder().getClientEmail(),
                    "Recordatorio de tu Sesión de Bienestar",
                    appt.getMeetingLink());
        }
    }
}