package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.Coupon;
import com.latiarcana.api_backend.repository.CouponRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class CouponService {

    @Autowired
    private CouponRepository repository;

    public Coupon validateAndGet(String code) {
        Coupon coupon = repository.findByCodeIgnoreCase(code)
                .orElseThrow(() -> new RuntimeException("El cupón no existe."));

        // Validar si está activo
        if (!coupon.getActive()) {
            throw new RuntimeException("El cupón ya no está vigente.");
        }

        // Validar fecha de expiración
        if (coupon.getExpirationDate() != null && coupon.getExpirationDate().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("El cupón ha expirado.");
        }

        return coupon;
    }

    // Lógica matemática para aplicar el descuento
    public double calculateDiscount(double originalPrice, double percent) {
        return originalPrice * (percent / 100);
    }
}