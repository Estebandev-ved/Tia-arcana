package com.latiarcana.api_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardStatsDTO {
    private Double totalRevenue; // Ingresos totales (Pagados)
    private Long totalSales; // Cantidad de servicios vendidos (=totalOrders)
    private Double averageTicket; // Promedio de venta por cliente
    private Double upsellingRevenue; // Dinero ganado solo por grabaciones ($15.000 COP c/u)
    private Long pendingOrders; // Órdenes que aún no han pagado
    private Map<String, Long> salesByService; // Ranking de servicios más pedidos

    // Campos adicionales para el frontend
    private Long totalUsers; // Total de usuarios registrados
    private Long pendingTestimonials; // Testimonios pendientes de aprobación

    // Getters adicionales para compatibilidad con frontend
    public Long getTotalOrders() {
        return totalSales; // totalSales es equivalente a totalOrders
    }
}
