package com.latiarcana.api_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String email;

    @JsonIgnore
    private String password; // Encriptada

    private String fullName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role = Role.USER;

    @Column(length = 20)
    private String phoneNumber; // Para 2FA y contacto directo

    private Boolean isPhoneVerified = false; // Estado verificación celular

    @OneToMany(mappedBy = "user")
    private List<Resource> resources; // Relación con sus guías y grabaciones

    @Column(columnDefinition = "TEXT")
    private String adminNotes; // Notas privadas del administrador (CRM)
}