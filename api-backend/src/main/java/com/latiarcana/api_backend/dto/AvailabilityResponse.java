package com.latiarcana.api_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AvailabilityResponse {
    private LocalDate date;
    private List<TimeSlotDTO> slots;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class TimeSlotDTO {
        private LocalTime time;
        private boolean available;
        private int remainingSpots;
    }
}
