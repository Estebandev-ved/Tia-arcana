package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.model.Order;
import com.latiarcana.api_backend.model.User;
import com.latiarcana.api_backend.repository.OrderRepository;
import com.latiarcana.api_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin/users")
public class AdminUserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getUserDetails(@PathVariable Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        List<Order> history = orderRepository.findByClientEmail(user.getEmail());

        Map<String, Object> response = new HashMap<>();
        response.put("user", user);
        response.put("history", history);

        // Calcular estadísticas rápidas del cliente
        double totalSpent = history.stream()
                .filter(order -> order.getStatus() != null && order.getStatus().name().equals("PAID"))
                .mapToDouble(Order::getFinalPrice)
                .sum();

        response.put("totalSpent", totalSpent);
        response.put("totalOrders", history.size());

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/notes")
    public ResponseEntity<User> updateAdminNotes(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOpt.get();
        if (payload.containsKey("adminNotes")) {
            user.setAdminNotes(payload.get("adminNotes"));
            userRepository.save(user);
        }

        return ResponseEntity.ok(user);
    }
}
