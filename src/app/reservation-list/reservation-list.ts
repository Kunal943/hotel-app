import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Reservation } from '../models/reservation';
import { ReservationService } from '../reservation/reservation.service';

@Component({
  selector: 'app-reservation-list',
  standalone: false,
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList implements OnInit {

  reservations: Reservation[] = [];

  constructor(private reservationService: ReservationService , private cdRef: ChangeDetectorRef) {
    
  }

  ngOnInit() {
    this.reservationService.getReservations().subscribe(reservations => {
      console.log("reservations is ", reservations);
      this.reservations = reservations;
      console.log("this.reservations is ", this.reservations);
      this.cdRef.detectChanges();
    });
  }

  deleteReservation(id: string) {
    this.reservationService.deleteReservation(id).subscribe(() => {
      console.log("Reservation deleted successfully");
    });
  }

}
