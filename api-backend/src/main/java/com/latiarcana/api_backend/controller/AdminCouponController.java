package com.latiarcana.api_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.latiarcana.api_backend.model.Coupon;
import com.latiarcana.api_backend.repository.CouponRepository;

import java.util.List;

@RestController
@RequestMapping("/api/admin/coupons")
public class AdminCouponController {

    @Autowired
    private CouponRepository repository;

    // GET: Listar todos los cupones
    @GetMapping
    public List<Coupon> getAll() {
        return repository.findAll();
    }

    @PostMapping("/create")
    public ResponseEntity<Coupon> create(@RequestBody Coupon coupon) {
        // Por defecto los cupones creados están activos
        coupon.setActive(true);
        return ResponseEntity.ok(repository.save(coupon));
    }
}