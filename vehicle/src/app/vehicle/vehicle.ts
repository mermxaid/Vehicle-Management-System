import { VehicleModel } from '../model/vehicle-model';
import { Component, OnInit } from '@angular/core';
import { VehicleService } from '../services/vehicleservice';
import { Router } from '@angular/router'; // Added Router for page navigation

@Component({
  selector: 'app-vehicle',
  standalone: false,
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.css',
})
export class Vehicle implements OnInit {

  vehicles: VehicleModel[] = [];

  // Injected Router here to enable page navigation
  constructor(private vehicleService: VehicleService, private router: Router) {}

  ngOnInit(): void {
    this.addNewData();
  }

  addNewData(): void {
    this.vehicleService.getVehicles().subscribe(
      data => {
        this.vehicles = data;
        console.log(this.vehicles);
      },
      error => {
        console.error('Error fetching vehicles:', error);
      }
    );
  }

  getTotalCost(): number {
    return this.vehicles.reduce(
      (total, vehicle) => total + vehicle.serviceCost,
      0
    );
  }

  // Navigates to the form layout with the target vehicle ID context
  editVehicle(vehicle: VehicleModel): void {
    this.router.navigate(['/vehicle/edit', vehicle.vehicleId]);
  }

  // Requests deletion from the backend and triggers a fresh grid sync update
  deleteVehicle(id: number): void {
    if (confirm('Are you sure you want to delete this log?')) {
      this.vehicleService.deleteVehicle(id).subscribe({
        next: () => {
          this.addNewData(); // Re-runs data fetch to refresh the table UI
        },
        error: (err) => {
          console.error('Error deleting vehicle:', err);
        }
      });
    }
  }
}
