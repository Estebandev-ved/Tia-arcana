package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.model.Role;
import com.latiarcana.api_backend.model.User;
import com.latiarcana.api_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

/**
 * DESARROLLO SOLAMENTE - Eliminar en producción
 * Endpoint temporal para crear usuario admin sin necesidad de SQL
 */
@RestController
@RequestMapping("/api/dev")
public class DevController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * Crea usuario admin si no existe
     * GET /api/dev/create-admin
     */
    @GetMapping("/create-admin")
    public ResponseEntity<?> createAdmin() {
        Optional<User> existing = userRepository.findByEmail("admin@latiarcana.com");

        if (existing.isPresent()) {
            return ResponseEntity.ok("Admin ya existe: admin@latiarcana.com");
        }

        User admin = new User();
        admin.setEmail("admin@latiarcana.com");
        admin.setFullName("Administrador");
        admin.setPassword(passwordEncoder.encode("Admin123!"));
        admin.setRole(Role.ADMIN);

        userRepository.save(admin);

        return ResponseEntity.ok(
                "✅ Usuario ADMIN creado exitosamente!\n\n" +
                        "Email: admin@latiarcana.com\n" +
                        "Password: Admin123!\n\n" +
                        "Login en: http://localhost:3000/login");
    }

    /**
     * Lista todos los usuarios (solo emails y roles)
     * GET /api/dev/users
     */
    @GetMapping("/users")
    public ResponseEntity<?> listUsers() {
        return ResponseEntity.ok(
                userRepository.findAll().stream()
                        .map(u -> u.getEmail() + " - " + u.getRole())
                        .toList());
    }

    /**
     * Forzar rol ADMIN al usuario admin
     * GET /api/dev/fix-admin-role
     */
    @GetMapping("/fix-admin-role")
    public ResponseEntity<?> fixAdminRole() {
        Optional<User> adminUser = userRepository.findByEmail("admin@latiarcana.com");

        if (!adminUser.isPresent()) {
            return ResponseEntity.badRequest().body("Usuario admin no existe");
        }

        User user = adminUser.get();
        user.setRole(Role.ADMIN);
        userRepository.save(user);

        return ResponseEntity.ok(
                "✅ Rol actualizado correctamente!\n\n" +
                        "Email: " + user.getEmail() + "\n" +
                        "Rol: " + user.getRole() + "\n\n" +
                        "Ahora DEBES:\n" +
                        "1. Cerrar sesión en la aplicación\n" +
                        "2. Limpiar localStorage (ejecuta en consola: localStorage.clear())\n" +
                        "3. Volver a iniciar sesión\n" +
                        "4. El botón de Admin debería aparecer");
    }
}
