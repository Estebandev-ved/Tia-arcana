package com.latiarcana.api_backend.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class SecurityConfig {

        @Autowired
        private JwtAuthenticationFilter jwtAuthenticationFilter;

        @Autowired
        private RateLimitingFilter rateLimitingFilter;

        @Value("${cors.allowed-origins:http://localhost:3000}")
        private String allowedOrigins;

        @Bean
        public PasswordEncoder passwordEncoder() {
                return new BCryptPasswordEncoder();
        }

        @Bean
        public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
                http
                                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                                .csrf(csrf -> csrf.disable()) // Disabled for REST API - consider enabling for web forms
                                .sessionManagement(session -> session
                                                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
                                                .maximumSessions(1))

                                // Security Headers
                                .headers(headers -> headers
                                                .contentTypeOptions(contentType -> contentType.disable())
                                                .frameOptions(frame -> frame.deny())
                                                .httpStrictTransportSecurity(hsts -> hsts
                                                                .includeSubDomains(true)
                                                                .maxAgeInSeconds(31536000)))

                                .authorizeHttpRequests(auth -> auth
                                                // Frontend static files (Next.js)
                                                .requestMatchers("/", "/index.html", "/*.html").permitAll()
                                                .requestMatchers("/_next/**", "/static/**").permitAll()
                                                .requestMatchers("/favicon.ico", "/robots.txt", "/sitemap.xml")
                                                .permitAll()
                                                // Rutas públicas de autenticación
                                                .requestMatchers("/api/auth/**").permitAll()
                                                // Rutas públicas de negocio
                                                .requestMatchers("/api/orders/**").permitAll()
                                                .requestMatchers("/api/services/**").permitAll()
                                                .requestMatchers("/api/testimonials/**").permitAll()
                                                .requestMatchers("/api/availability/**").permitAll()
                                                .requestMatchers("/api/contact/**").permitAll()
                                                // DEV endpoints (REMOVER EN PRODUCCIÓN)
                                                .requestMatchers("/api/dev/**").permitAll()
                                                // Swagger UI
                                                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**",
                                                                "/swagger-ui.html")
                                                .permitAll()
                                                // Archivos estáticos del backend
                                                .requestMatchers("/uploads/**").permitAll()
                                                // Actuator endpoints (si están habilitados)
                                                .requestMatchers("/actuator/health", "/actuator/info").permitAll()
                                                // Rutas de admin requieren rol ADMIN
                                                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                                                // Todo lo demás requiere autenticación
                                                .anyRequest().authenticated())
                                .addFilterBefore(rateLimitingFilter, UsernamePasswordAuthenticationFilter.class)
                                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

                return http.build();
        }

        @Bean
        public CorsConfigurationSource corsConfigurationSource() {
                CorsConfiguration configuration = new CorsConfiguration();

                // Parse allowed origins from environment variable
                List<String> allowedOriginsList = Arrays.asList(allowedOrigins.split(","));
                configuration.setAllowedOrigins(allowedOriginsList);

                // Allowed HTTP methods
                configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

                // Allowed headers
                configuration.setAllowedHeaders(Arrays.asList(
                                "Authorization",
                                "Content-Type",
                                "Accept",
                                "X-Requested-With",
                                "Cache-Control"));

                // Expose headers that frontend can read
                configuration.setExposedHeaders(Arrays.asList(
                                "Authorization",
                                "Content-Disposition"));

                configuration.setAllowCredentials(true);
                configuration.setMaxAge(3600L); // Cache preflight for 1 hour

                UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
                source.registerCorsConfiguration("/**", configuration);
                return source;
        }
}
