import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehicleService } from '../services/vehicleservice';
import { VehicleModel } from '../model/vehicle-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vehicleform',
  standalone: false,
  templateUrl: './vehicleform.html',
  styleUrl: './vehicleform.css',
})
export class Vehicleform {

  vehicleForm!: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private vehicleService: VehicleService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.vehicleForm = this.fb.group({

      vehicleNumber: ['', [Validators.required]],

      vehicleOwner: ['', [Validators.required]],

      vehicleModel: ['', [Validators.required]],

      serviceType: ['', [Validators.required]],

      serviceCost: ['', [Validators.required, Validators.min(0)]]

    });

  }

  onSubmit(): void {

    if (this.vehicleForm.valid) {

      const newVehicle: VehicleModel = this.vehicleForm.value;

      this.vehicleService.addVehicle(newVehicle).subscribe(

        response => {

          console.log('Vehicle added: ', response);

          this.vehicleForm.reset();

          this.router.navigateByUrl('/vehicle/all');

        },

        error => {

          console.error('Error adding vehicle: ', error);

        }

      );

    }

  }

}