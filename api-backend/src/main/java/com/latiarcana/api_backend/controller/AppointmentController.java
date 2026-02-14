package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.dto.AppointmentRequest;
import com.latiarcana.api_backend.model.Order;
import com.latiarcana.api_backend.model.ServiceEntity;
import com.latiarcana.api_backend.repository.ServiceRepository;
import com.latiarcana.api_backend.service.AvailabilityService;
import com.latiarcana.api_backend.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Controlador para manejar la creación de citas
 */
@RestController
@RequestMapping("/api/admin/appointments")
public class AppointmentController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private AvailabilityService availabilityService;

    /**
     * Endpoint para listar todas las citas (appointments)
     * GET /api/admin/appointments
     */
    @GetMapping
    public ResponseEntity<?> getAllAppointments() {
        try {
            // Obtener todas las órdenes que tienen una fecha programada
            var appointments = orderService.getAllAppointmentsWithDetails();
            return ResponseEntity.ok(appointments);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    /**
     * Endpoint para crear una nueva reserva de cita
     * POST /api/appointments/create
     */
    @PostMapping("/create")
    public ResponseEntity<?> createAppointment(@RequestBody AppointmentRequest request) {
        try {
            // 1. Validar que el servicio existe
            ServiceEntity service = serviceRepository.findById(request.getServiceId())
                    .orElseThrow(() -> new RuntimeException("Servicio no encontrado"));

            // 2. Convertir el appointmentDate a LocalDateTime
            LocalDateTime scheduledTime = request.getScheduledTime();

            // 3. Validar que el horario esté disponible
            if (!availabilityService.isSlotAvailable(scheduledTime)) {
                Map<String, String> error = new HashMap<>();
                error.put("message", "El horario seleccionado ya no está disponible");
                return ResponseEntity.badRequest().body(error);
            }

            // 4. Crear la pre-orden con todos los datos
            Order order = orderService.createPreOrder(
                    service,
                    request.getClientName(),
                    request.getClientEmail(),
                    scheduledTime,
                    request.isIncludeRecording());

            // 5. Retornar la orden creada
            return ResponseEntity.ok(order);

        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }
}
