package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.dto.AvailabilityResponse;
import com.latiarcana.api_backend.service.AvailabilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Controller for appointment availability endpoints
 */
@RestController
@RequestMapping("/api/availability")
public class AvailabilityController {

    @Autowired
    private AvailabilityService availabilityService;

    /**
     * Get available time slots for a specific date
     * GET /api/availability/date?date=2026-01-25
     */
    @GetMapping("/date")
    public ResponseEntity<AvailabilityResponse> getAvailabilityForDate(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {

        AvailabilityResponse availability = availabilityService.getAvailabilityForDate(date);
        return ResponseEntity.ok(availability);
    }

    /**
     * Get availability summary for a month (for calendar view)
     * GET /api/availability/month?year=2026&month=1
     */
    @GetMapping("/month")
    public ResponseEntity<List<AvailabilityResponse>> getAvailabilityForMonth(
            @RequestParam int year,
            @RequestParam int month) {

        List<AvailabilityResponse> monthAvailability = availabilityService.getAvailabilityForMonth(year, month);
        return ResponseEntity.ok(monthAvailability);
    }

    /**
     * Check if a specific date has any availability
     * GET /api/availability/check?date=2026-01-25
     */
    @GetMapping("/check")
    public ResponseEntity<Map<String, Object>> checkDateAvailability(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {

        boolean hasAvailability = availabilityService.hasAvailabilityOnDate(date);
        return ResponseEntity.ok(Map.of(
                "date", date.toString(),
                "hasAvailability", hasAvailability));
    }

    /**
     * Get all blocked dates
     * GET /api/availability/blocked
     */
    @GetMapping("/blocked")
    public ResponseEntity<List<com.latiarcana.api_backend.model.BlockedDate>> getBlockedDates() {
        return ResponseEntity.ok(availabilityService.getBlockedDates());
    }

    /**
     * Block a specific date
     * POST /api/availability/block
     * Body: { "date": "2026-05-20", "reason": "Vacaciones" }
     */
    @PostMapping("/block")
    public ResponseEntity<?> blockDate(@RequestBody Map<String, String> payload) {
        String dateStr = payload.get("date");
        String reason = payload.get("reason");

        if (dateStr == null) {
            return ResponseEntity.badRequest().body("Date is required");
        }

        try {
            LocalDate date = LocalDate.parse(dateStr);
            com.latiarcana.api_backend.model.BlockedDate blockedDate = availabilityService.blockDate(date, reason);
            return ResponseEntity.ok(blockedDate);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Error blocking date: " + e.getMessage());
        }
    }

    /**
     * Unblock a specific date
     * DELETE /api/availability/block?date=2026-05-20
     */
    @DeleteMapping("/block")
    public ResponseEntity<?> unblockDate(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        availabilityService.unblockDate(date);
        return ResponseEntity.ok().build();
    }
}
