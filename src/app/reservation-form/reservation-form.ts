import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReservationService } from '../reservation/reservation.service';
import { Reservation } from '../models/reservation';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-reservation-form',
  standalone: false,
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css'
})
export class ReservationForm implements OnInit {
  reservationForm: FormGroup = new FormGroup({});

  constructor(private formBuilder: FormBuilder,
    private reservationService: ReservationService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  private cdRef: ChangeDetectorRef) {

  }

  ngOnInit(): void {
    this.reservationForm = this.formBuilder.group({
      id: [''],
      guestName: ['', Validators.required],
      guestEmail: ['', [Validators.required, Validators.email]],
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      roomNumber: ['',  Validators.required],
    });

    let id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.reservationService.getReservation(id).subscribe((reservation: any) => {
        // Handle if API returns array instead of JSON
        const data = Array.isArray(reservation) ? reservation[0] : reservation;
        this.reservationForm.patchValue(data);
      });
    }
  }

  onSubmit() {
    if (this.reservationForm.valid) {
      console.log("valid");
      let reservation: Reservation = this.reservationForm.value;
      let id = this.activatedRoute.snapshot.paramMap.get('id');
      
      if (id) {
        this.reservationService.updateReservation(id, reservation).subscribe(reservation => {
          console.log("Reservation updated successfully");
        });
      } else {
        this.reservationService.addReservation(reservation).subscribe(() => {
          console.log("Reservation added successfully");
        });
      }

      this.router.navigate(['/list']);
    }
  }
}
