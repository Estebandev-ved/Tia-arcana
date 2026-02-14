package com.latiarcana.api_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.latiarcana.api_backend.model.User;
import com.latiarcana.api_backend.repository.UserRepository;
import com.latiarcana.api_backend.security.JwtUtils;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    // REGISTRO: Crea el usuario para el área privada
    public User register(User user) {
        // Check if user already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Ya existe un usuario con este email");
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    // LOGIN: Valida y devuelve el token JWT
    public String login(String email, String rawPassword) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        return jwtUtils.generateToken(user.getEmail(), user.getRole().name());
    }

    // Genera token para un usuario (usado en refresh)
    public String generateToken(User user) {
        return jwtUtils.generateToken(user.getEmail(), user.getRole().name());
    }

    // RECUPERACIÓN: Genera token para resetear contraseña
    public String forgotPassword(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        return jwtUtils.generatePasswordResetToken(user.getEmail());
    }

    // RECUPERACIÓN: Cambia la contraseña con el token
    public void resetPassword(String token, String newPassword) {
        if (!jwtUtils.validateToken(token)) {
            throw new RuntimeException("Token inválido o expirado");
        }

        String email = jwtUtils.getEmailFromToken(token);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }
}
