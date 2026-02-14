package com.latiarcana.api_backend.model;

public enum OrderStatus {
    PENDING, // Creada, esperando pago
    PAID, // Pago confirmado por Webhook [cite: 14]
    CANCELLED, // Pago fallido o tiempo de espera agotado [cite: 17]
    REFUNDED // Para devoluciones según la política de cancelación
}