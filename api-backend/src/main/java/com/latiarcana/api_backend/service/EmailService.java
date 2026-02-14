package com.latiarcana.api_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendLeadMagnet(String toEmail, String resourceLink) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject("Tu Ritual de Inicio de Semana - Templo Digital");
        message.setText("Gracias por unirte. Descarga tu ritual aquí: " + resourceLink);
        mailSender.send(message); // [cite: 34, 38]
    }

    public void sendReminderEmail(String toEmail, String subject, String meetingLink) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject(subject);
        message.setText("Hola,\n\n" +
                "Este es un recordatorio de tu sesión programada.\n\n" +
                "Enlace de tu sesión: " + meetingLink + "\n\n" +
                "Te esperamos pronto.\n\n" +
                "Con amor,\nLa Tía Arcana");
        mailSender.send(message);
    }

    public void sendSimpleEmail(String toEmail, String subject, String body) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(toEmail);
        message.setSubject(subject);
        message.setText(body);
        mailSender.send(message);
    }
}
