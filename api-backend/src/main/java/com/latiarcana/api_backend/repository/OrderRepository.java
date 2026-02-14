package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.Order;
import com.latiarcana.api_backend.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.time.LocalDateTime;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Find orders scheduled within a time range (for availability checking)
    List<Order> findByScheduledTimeBetween(LocalDateTime start, LocalDateTime end);

    // Find orders by user ID (CRM History) - Changed to Email matching
    List<Order> findByClientEmail(String clientEmail);

    // Sumar el precio final de todas las órdenes pagadas
    @Query("SELECT SUM(o.finalPrice) FROM Order o WHERE o.status = com.latiarcana.api_backend.model.OrderStatus.PAID")
    Double sumTotalRevenue();

    // Contar cuántas grabaciones se han vendido (Upselling)
    @Query("SELECT COUNT(o) FROM Order o WHERE o.status = com.latiarcana.api_backend.model.OrderStatus.PAID AND o.sessionRecorded = true")
    Long countUpsellingSales();

    // Contar órdenes por su estado
    Long countByStatus(OrderStatus status);

    // Obtener ventas agrupadas por el nombre comercial del servicio
    @Query("SELECT o.service.commercialName, COUNT(o) FROM Order o WHERE o.status = com.latiarcana.api_backend.model.OrderStatus.PAID GROUP BY o.service.commercialName")
    List<Object[]> getSalesByServiceMapping();
}
