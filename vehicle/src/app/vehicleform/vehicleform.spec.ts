import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vehicleform } from './vehicleform';

describe('Vehicleform', () => {
  let component: Vehicleform;
  let fixture: ComponentFixture<Vehicleform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Vehicleform],
    }).compileComponents();

    fixture = TestBed.createComponent(Vehicleform);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
