import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationList } from '../reservation-list/reservation-list';
import { ReservationForm } from '../reservation-form/reservation-form';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HomeModule } from '../home/home-module';


@NgModule({
  declarations: [
    ReservationList,
    ReservationForm
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    HomeModule
  ]
})
export class ReservationModule { }
