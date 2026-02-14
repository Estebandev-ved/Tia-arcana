package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.dto.OrderRequest;
import com.latiarcana.api_backend.model.Order;
import com.latiarcana.api_backend.model.ServiceEntity;
import com.latiarcana.api_backend.repository.ServiceRepository;
import com.latiarcana.api_backend.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private ServiceRepository serviceRepository;

    @PostMapping("/create")
    public ResponseEntity<?> createOrder(@Valid @RequestBody OrderRequest request) {
        // Buscamos el servicio
        ServiceEntity service = serviceRepository.findById(request.getServiceId())
                .orElseThrow(() -> new RuntimeException("Servicio no encontrado"));

        // Iniciamos la Pre-Orden en estado PENDING (ahora con clientName)
        Order newOrder = orderService.createPreOrder(
                service,
                request.getClientName(), // Agregado: nombre del cliente
                request.getClientEmail(),
                request.getSelectedTime(),
                request.isWantRecording());

        return ResponseEntity.ok(newOrder);
    }
}
