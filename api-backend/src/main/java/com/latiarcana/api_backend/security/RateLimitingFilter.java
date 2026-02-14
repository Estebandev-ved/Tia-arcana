package com.latiarcana.api_backend.security;

import com.latiarcana.api_backend.service.RateLimitingService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;

/**
 * Filter that applies rate limiting to incoming requests
 * Protects against brute force attacks and API abuse
 */
@Component
public class RateLimitingFilter extends OncePerRequestFilter {

    @Autowired
    private RateLimitingService rateLimitingService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        String clientIp = getClientIP(request);
        String path = request.getRequestURI();
        String method = request.getMethod();

        // Skip rate limiting for non-POST/PUT requests on sensitive endpoints
        if (!method.equals("POST") && !method.equals("PUT")) {
            filterChain.doFilter(request, response);
            return;
        }

        boolean allowed = true;
        String limitType = "general";

        // Apply specific limits based on endpoint
        if (path.equals("/api/auth/login")) {
            allowed = rateLimitingService.isLoginAllowed(clientIp);
            limitType = "login";
        } else if (path.equals("/api/auth/register")) {
            allowed = rateLimitingService.isRegistrationAllowed(clientIp);
            limitType = "register";
        } else if (path.startsWith("/api/orders") || path.startsWith("/api/contact")) {
            allowed = rateLimitingService.isGeneralRequestAllowed(clientIp);
            limitType = "api";
        }

        if (!allowed) {
            // Log the rate limit hit
            System.err.println(String.format(
                    "[RATE LIMIT] %s - IP: %s, Path: %s, Type: %s",
                    LocalDateTime.now(), clientIp, path, limitType));

            // Return 429 Too Many Requests
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.getWriter().write(String.format(
                    "{\"timestamp\":\"%s\",\"status\":429,\"error\":\"Too Many Requests\",\"message\":\"Has excedido el límite de solicitudes. Por favor espera un momento e intenta nuevamente.\",\"path\":\"%s\"}",
                    LocalDateTime.now(), path));
            return;
        }

        // Add rate limit headers
        response.setHeader("X-RateLimit-Remaining",
                String.valueOf(rateLimitingService.getRemainingLoginAttempts(clientIp)));

        filterChain.doFilter(request, response);
    }

    /**
     * Extract client IP address, handling proxies
     */
    private String getClientIP(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            // Take the first IP in case of multiple proxies
            return xForwardedFor.split(",")[0].trim();
        }

        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty()) {
            return xRealIp;
        }

        return request.getRemoteAddr();
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        // Skip rate limiting for static resources and swagger
        return path.startsWith("/uploads/")
                || path.startsWith("/swagger-ui")
                || path.startsWith("/v3/api-docs")
                || path.startsWith("/actuator");
    }
}
