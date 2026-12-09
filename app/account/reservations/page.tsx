import ReservationCard from "@/app/_components/ReservationCard";
import { auth } from "@/public/_lib/auth";
import { getBookings } from "@/public/_lib/data-service";
import Link from "next/link";

export const metadata = {
  title: "Reservations",
};

type Booking = {
  id: string;
  cabinName: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  guestId: number,
  
};

export default async function Page() {
  // CHANGE
  const session = await auth();
  const bookings = await getBookings(session.user.guestId);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Your reservations
      </h2>

      {bookings.length === 0 ? (
        <p className="text-lg">
          You have no reservations yet. Check out our{" "}
          <Link className="underline text-accent-500" href="/cabins">
            luxury cabins &rarr;
          </Link>
        </p>
      ) : (
        <ul className="space-y-6">
          {bookings.map((booking) => (
            <ReservationCard booking={booking} key={booking.id} />
          ))}
        </ul>
      )}
    </div>
  );
}
