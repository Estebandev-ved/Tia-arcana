package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.dto.AvailabilityResponse;
import com.latiarcana.api_backend.dto.AvailabilityResponse.TimeSlotDTO;
import com.latiarcana.api_backend.model.Order;
import com.latiarcana.api_backend.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.*;
import java.util.ArrayList;
import java.util.List;

/**
 * Service for managing appointment availability
 */
@Service
public class AvailabilityService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private com.latiarcana.api_backend.repository.BlockedDateRepository blockedDateRepository;

    // Default working hours (9 AM to 8 PM, excluding 12-2 PM lunch)
    private static final LocalTime WORK_START = LocalTime.of(9, 0);
    private static final LocalTime WORK_END = LocalTime.of(20, 0);
    private static final LocalTime LUNCH_START = LocalTime.of(12, 0);
    private static final LocalTime LUNCH_END = LocalTime.of(14, 0);

    // Session duration in minutes
    private static final int SESSION_DURATION = 60;

    // Days closed (Sunday)
    private static final List<DayOfWeek> CLOSED_DAYS = List.of(DayOfWeek.SUNDAY);

    /**
     * Get available time slots for a specific date
     */
    public AvailabilityResponse getAvailabilityForDate(LocalDate date) {
        List<TimeSlotDTO> slots = new ArrayList<>();

        // Check if day is blocked (vacations, holidays)
        if (blockedDateRepository.existsByDate(date)) {
            return new AvailabilityResponse(date, slots); // Empty slots = unavailable
        }

        // Check if it's a closed day
        if (CLOSED_DAYS.contains(date.getDayOfWeek())) {
            return new AvailabilityResponse(date, slots);
        }

        // Check if date is in the past
        if (date.isBefore(LocalDate.now())) {
            return new AvailabilityResponse(date, slots);
        }

        // Get existing bookings for this date
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(23, 59, 59);
        List<Order> existingBookings = orderRepository.findByScheduledTimeBetween(startOfDay, endOfDay);

        // Generate time slots
        LocalTime currentTime = WORK_START;
        while (currentTime.isBefore(WORK_END)) {
            // Skip lunch break
            if (!currentTime.isBefore(LUNCH_START) && currentTime.isBefore(LUNCH_END)) {
                currentTime = LUNCH_END;
                continue;
            }

            // Check if slot is available
            LocalDateTime slotDateTime = LocalDateTime.of(date, currentTime);
            boolean isBooked = isSlotBooked(slotDateTime, existingBookings);

            // For today, check if time has passed
            boolean isPastTime = date.equals(LocalDate.now()) &&
                    currentTime.isBefore(LocalTime.now().plusHours(2)); // 2 hour buffer

            slots.add(new TimeSlotDTO(
                    currentTime,
                    !isBooked && !isPastTime,
                    isBooked || isPastTime ? 0 : 1));

            currentTime = currentTime.plusMinutes(SESSION_DURATION);
        }

        return new AvailabilityResponse(date, slots);
    }

    /**
     * Get availability for a range of dates (for calendar view)
     */
    public List<AvailabilityResponse> getAvailabilityForMonth(int year, int month) {
        List<AvailabilityResponse> monthAvailability = new ArrayList<>();

        LocalDate startDate = LocalDate.of(year, month, 1);
        LocalDate endDate = startDate.plusMonths(1).minusDays(1);

        LocalDate currentDate = startDate;
        while (!currentDate.isAfter(endDate)) {
            monthAvailability.add(getAvailabilityForDate(currentDate));
            currentDate = currentDate.plusDays(1);
        }

        return monthAvailability;
    }

    /**
     * Check if a specific date has any available slots
     */
    public boolean hasAvailabilityOnDate(LocalDate date) {
        AvailabilityResponse availability = getAvailabilityForDate(date);
        return availability.getSlots().stream().anyMatch(TimeSlotDTO::isAvailable);
    }

    /**
     * Check if a specific slot is booked
     */
    private boolean isSlotBooked(LocalDateTime slotTime, List<Order> bookings) {
        return bookings.stream()
                .anyMatch(order -> order.getScheduledTime() != null &&
                        order.getScheduledTime().equals(slotTime) &&
                        !order.getStatus().equals("CANCELLED"));
    }

    /**
     * Validate if a requested time slot is available
     */
    public boolean isSlotAvailable(LocalDateTime requestedTime) {
        LocalDate date = requestedTime.toLocalDate();
        LocalTime time = requestedTime.toLocalTime();

        // Check if date is blocked
        if (blockedDateRepository.existsByDate(date)) {
            return false;
        }

        // Check basic constraints
        if (CLOSED_DAYS.contains(date.getDayOfWeek())) {
            return false;
        }

        if (time.isBefore(WORK_START) || !time.isBefore(WORK_END)) {
            return false;
        }

        if (!time.isBefore(LUNCH_START) && time.isBefore(LUNCH_END)) {
            return false;
        }

        // Check if already booked
        LocalDateTime startOfDay = date.atStartOfDay();
        LocalDateTime endOfDay = date.atTime(23, 59, 59);
        List<Order> existingBookings = orderRepository.findByScheduledTimeBetween(startOfDay, endOfDay);

        return !isSlotBooked(requestedTime, existingBookings);
    }

    // --- Blocked Dates Management ---

    public com.latiarcana.api_backend.model.BlockedDate blockDate(LocalDate date, String reason) {
        if (blockedDateRepository.existsByDate(date)) {
            throw new IllegalArgumentException("Date is already blocked");
        }
        com.latiarcana.api_backend.model.BlockedDate blockedDate = new com.latiarcana.api_backend.model.BlockedDate();
        blockedDate.setDate(date);
        blockedDate.setReason(reason);
        return blockedDateRepository.save(blockedDate);
    }

    public void unblockDate(LocalDate date) {
        blockedDateRepository.findByDate(date).ifPresent(blockedDateRepository::delete);
    }

    public List<com.latiarcana.api_backend.model.BlockedDate> getBlockedDates() {
        return blockedDateRepository.findAll();
    }
}
