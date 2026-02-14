package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.*;
import com.latiarcana.api_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    public Order createPreOrder(ServiceEntity service, String clientName, String email,
            LocalDateTime selectedTime, boolean wantRecording) {
        // 1. Validación: Verificamos si el horario ya está ocupado
        if (appointmentRepository.existsByScheduledTime(selectedTime)) {
            throw new RuntimeException("El horario seleccionado ya no está disponible.");
        }

        // 2. Calcular precio final (precio base + grabación si aplica)
        BigDecimal recordingFee = wantRecording ? new BigDecimal("20000.0") : BigDecimal.ZERO;
        Double finalPrice = service.getPrice().doubleValue() + recordingFee.doubleValue();

        // 3. Creación de la Pre-Orden (Estado PENDING)
        Order order = new Order();
        order.setService(service);
        order.setClientName(clientName);
        order.setClientEmail(email);
        order.setScheduledTime(selectedTime); // ✅ GUARDAMOS LA FECHA/HORA DE LA CITA
        order.setCreatedAt(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);
        order.setSessionRecorded(wantRecording);
        order.setFinalPrice(finalPrice);

        return orderRepository.save(order);
    }

    /**
     * Obtener todas las citas (órdenes con fecha programada)
     */
    public java.util.List<Order> getAllAppointmentsWithDetails() {
        // Retornamos todas las órdenes que tienen un scheduledTime definido
        // (no nulo significa que es una cita programada)
        return orderRepository.findAll().stream()
                .filter(order -> order.getScheduledTime() != null)
                .sorted((a, b) -> b.getScheduledTime().compareTo(a.getScheduledTime())) // Más recientes primero
                .collect(java.util.stream.Collectors.toList());
    }
}