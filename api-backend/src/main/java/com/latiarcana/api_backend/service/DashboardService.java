package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.dto.DashboardStatsDTO;
import com.latiarcana.api_backend.model.OrderStatus;
import com.latiarcana.api_backend.repository.OrderRepository;
import com.latiarcana.api_backend.repository.UserRepository;
import com.latiarcana.api_backend.repository.TestimonialRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
public class DashboardService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TestimonialRepository testimonialRepository;

    public DashboardStatsDTO getGlobalStats() {
        Double totalRevenue = orderRepository.sumTotalRevenue();
        totalRevenue = (totalRevenue != null) ? totalRevenue : 0.0;

        Long totalSales = orderRepository.countByStatus(OrderStatus.PAID);
        Long pendingOrders = orderRepository.countByStatus(OrderStatus.PENDING);

        // Cálculo del Upselling ($15.000 COP por grabación)
        Long upsellingCount = orderRepository.countUpsellingSales();
        Double upsellingRevenue = upsellingCount * 15000.0;

        // Promedio de ticket
        Double averageTicket = (totalSales > 0) ? totalRevenue / totalSales : 0.0;

        // Mapeo de popularidad de servicios
        Map<String, Long> salesMap = new HashMap<>();
        orderRepository.getSalesByServiceMapping().forEach(result -> {
            salesMap.put((String) result[0], (Long) result[1]);
        });

        // Datos adicionales para el panel de admin
        Long totalUsers = userRepository.count();
        Long pendingTestimonials = testimonialRepository.countByIsApprovedFalse();

        DashboardStatsDTO stats = new DashboardStatsDTO();
        stats.setTotalRevenue(totalRevenue);
        stats.setTotalSales(totalSales);
        stats.setAverageTicket(averageTicket);
        stats.setUpsellingRevenue(upsellingRevenue);
        stats.setPendingOrders(pendingOrders);
        stats.setSalesByService(salesMap);
        stats.setTotalUsers(totalUsers);
        stats.setPendingTestimonials(pendingTestimonials);

        return stats;
    }
}
