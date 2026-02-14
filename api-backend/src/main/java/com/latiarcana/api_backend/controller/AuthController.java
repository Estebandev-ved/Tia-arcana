package com.latiarcana.api_backend.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.latiarcana.api_backend.dto.AuthResponse;
import com.latiarcana.api_backend.dto.LoginRequest;
import com.latiarcana.api_backend.dto.RefreshTokenRequest;
import com.latiarcana.api_backend.dto.RegisterRequest;
import com.latiarcana.api_backend.model.RefreshToken;
import com.latiarcana.api_backend.model.User;
import com.latiarcana.api_backend.service.AuthService;
import com.latiarcana.api_backend.service.RefreshTokenService;
import com.latiarcana.api_backend.repository.UserRepository;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private RefreshTokenService refreshTokenService;

    @Autowired
    private UserRepository userRepository;

    @Value("${jwt.expiration:86400000}")
    private Long jwtExpirationMs;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@Valid @RequestBody RegisterRequest request) {
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setFullName(request.getFullName());
        user.setPhoneNumber(request.getPhoneNumber()); // Guardar teléfono

        User registeredUser = authService.register(user);

        return ResponseEntity.ok(Map.of(
                "message", "Usuario registrado exitosamente",
                "userId", registeredUser.getId(),
                "email", registeredUser.getEmail()));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        String accessToken = authService.login(request.getEmail(), request.getPassword());

        // Get user and create refresh token
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        RefreshToken refreshToken = refreshTokenService.createRefreshToken(user);

        return ResponseEntity.ok(AuthResponse.of(
                accessToken,
                refreshToken.getToken(),
                jwtExpirationMs));
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refreshToken(@Valid @RequestBody RefreshTokenRequest request) {
        RefreshToken refreshToken = refreshTokenService.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new RuntimeException("Refresh token inválido"));

        // Verify token is not expired
        refreshToken = refreshTokenService.verifyExpiration(refreshToken);

        // Generate new access token
        User user = refreshToken.getUser();
        String accessToken = authService.generateToken(user);

        // Create new refresh token (rotation)
        RefreshToken newRefreshToken = refreshTokenService.createRefreshToken(user);

        return ResponseEntity.ok(AuthResponse.of(
                accessToken,
                newRefreshToken.getToken(),
                jwtExpirationMs));
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(@Valid @RequestBody RefreshTokenRequest request) {
        refreshTokenService.deleteByToken(request.getRefreshToken());
        return ResponseEntity.ok(Map.of("message", "Sesión cerrada exitosamente"));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, String>> forgotPassword(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String token = authService.forgotPassword(email);

        // SIMULACIÓN DE ENVÍO DE CORREO (En producción usar JavaMailSender)
        System.out.println("\n-------------------------------------------------------------");
        System.out.println("SIMULACIÓN DE CORREO DE RECUPERACIÓN PARA: " + email);
        System.out.println("LINK DE RECUPERACIÓN: http://localhost:3000/recuperar?token=" + token);
        System.out.println("-------------------------------------------------------------\n");

        return ResponseEntity.ok(Map.of("message", "Si el correo existe, se ha enviado un enlace de recuperación."));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, String>> resetPassword(
            @Valid @RequestBody com.latiarcana.api_backend.dto.PasswordResetRequest request) {
        authService.resetPassword(request.getToken(), request.getNewPassword());
        return ResponseEntity.ok(Map.of("message", "Contraseña actualizada exitosamente."));
    }
}
