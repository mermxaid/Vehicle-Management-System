package com.edu.vehicle.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.edu.vehicle.model.Vehicle;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

}