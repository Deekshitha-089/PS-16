package com.hospitality.inventoryservice.repository;

import com.hospitality.inventoryservice.entity.Room;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoomRepository extends JpaRepository<Room, Long> {
}