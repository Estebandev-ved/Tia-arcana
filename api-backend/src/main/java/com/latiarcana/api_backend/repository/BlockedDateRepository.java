package com.latiarcana.api_backend.repository;

import com.latiarcana.api_backend.model.BlockedDate;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.Optional;

public interface BlockedDateRepository extends JpaRepository<BlockedDate, Long> {
    Optional<BlockedDate> findByDate(LocalDate date);

    boolean existsByDate(LocalDate date);
}
