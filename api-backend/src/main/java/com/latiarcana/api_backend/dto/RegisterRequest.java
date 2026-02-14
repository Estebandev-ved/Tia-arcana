package com.latiarcana.api_backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "El email es requerido")
    @Email(message = "El formato del email es inválido")
    private String email;

    @NotBlank(message = "La contraseña es requerida")
    @Size(min = 8, max = 100, message = "La contraseña debe tener al menos 8 caracteres")
    // Regex: Al menos 1 mayúscula, 1 número, 1 especial opcional, mín 8 chars
    @jakarta.validation.constraints.Pattern(regexp = "^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z]).{8,}$", message = "La contraseña debe tener al menos una mayúscula, una minúscula y un número")
    private String password;

    @NotBlank(message = "El número de celular es requerido para seguridad")
    @Size(min = 10, max = 15, message = "El número debe tener entre 10 y 15 dígitos")
    private String phoneNumber;

    @NotBlank(message = "El nombre completo es requerido")
    @Size(min = 2, max = 100, message = "El nombre debe tener entre 2 y 100 caracteres")
    private String fullName;
}
