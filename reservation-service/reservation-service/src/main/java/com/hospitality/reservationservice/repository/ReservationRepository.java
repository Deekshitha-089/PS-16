package com.hospitality.reservationservice.repository;

import com.hospitality.reservationservice.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReservationRepository
        extends JpaRepository<Reservation, Long> {

    List<Reservation> findByGuestEmail(String guestEmail);
}