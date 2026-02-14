package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CouponRepository extends JpaRepository<Coupon, Long> {
    // Busca un cupón por su código (ej: 'MISTICO10')
    Optional<Coupon> findByCodeIgnoreCase(String code);
}