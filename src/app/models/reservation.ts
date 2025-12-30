export interface Reservation {
    id: string;
    guestName: string;
    guestEmail: string;
    roomNumber: number;
    checkInDate: Date;
    checkOutDate: Date;
}
