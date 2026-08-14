// import { NgModule } from '@angular/core';
// import { RouterModule, Routes } from '@angular/router';

// const routes: Routes = [];

// @NgModule({
//   imports: [RouterModule.forRoot(routes)],
//   exports: [RouterModule]
// })
// export class AppRoutingModule { }
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Vehicle } from './vehicle/vehicle';
import { Vehicleform } from './vehicleform/vehicleform';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'vehicle/all',
    pathMatch: 'full'
  },
  {
    path: 'vehicle/add',
    component: Vehicleform
  },
  // Added the parameterized route for editing existing records
  {
    path: 'vehicle/edit/:id',
    component: Vehicleform
  },
  {
    path: 'vehicle/all',
    component: Vehicle
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
