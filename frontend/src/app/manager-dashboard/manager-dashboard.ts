import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookingService } from '../booking-service';
import { BookingReceipt } from '../models/booking.types';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manager-dashboard.html',
  styleUrls: ['./manager-dashboard.css']
})
export class ManagerDashboardComponent implements OnInit {

  historicalBookings: BookingReceipt[] = [];

  @Output() logoutTerminal = new EventEmitter<void>();

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {

  console.log("Loading bookings...");

  this.bookingService.getBookings().subscribe({

    next: (bookings) => {

      console.log("Bookings received:", bookings);

      this.historicalBookings = bookings;

    },

    error: (err) => {

      console.error("Failed to load bookings", err);

    }

  });

}

  get totalDashboardGold(): number {
    return this.historicalBookings.reduce((sum, b) => sum + b.grandTotal, 0);
  }

  get totalDashboardNights(): number {
    return this.historicalBookings.reduce((sum, b) => sum + b.nights, 0);
  }

  get totalDashboardRestoCount(): number {
    return this.historicalBookings.filter(b => b.restaurantCoverage).length;
  }

}