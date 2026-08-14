package com.edu.vehicle.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.edu.vehicle.model.Vehicle;
import com.edu.vehicle.repository.VehicleRepository;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepository vehicleRepository;

    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public Vehicle addVehicle(Vehicle vehicle) {
        return vehicleRepository.save(vehicle);
    }

    public Vehicle getVehicleById(Long id) {
        return vehicleRepository.findById(id).orElse(null);
    }

    public Vehicle updateVehicle(Long id, Vehicle vehicle) {

        Vehicle existingVehicle = vehicleRepository.findById(id).orElse(null);

        if (existingVehicle != null) {

            existingVehicle.setVehicleNumber(vehicle.getVehicleNumber());
            existingVehicle.setVehicleOwner(vehicle.getVehicleOwner());
            existingVehicle.setVehicleModel(vehicle.getVehicleModel());
            existingVehicle.setServiceType(vehicle.getServiceType());
            existingVehicle.setServiceCost(vehicle.getServiceCost());

            return vehicleRepository.save(existingVehicle);
        }

        return null;
    }

    public void deleteVehicle(Long id) {

        Vehicle existingVehicle = vehicleRepository.findById(id).orElse(null);

        if (existingVehicle != null) {
            vehicleRepository.deleteById(id);
        }
    }
}