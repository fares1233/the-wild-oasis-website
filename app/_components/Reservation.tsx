import {
  getBookedDatesByCabinId,
  getSettings,
} from "@/public/_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";
import { auth } from "@/public/_lib/auth";
import LoginMessage from "./LoginMessage";

type ReservationProps = {
  cabin: {
    id: number;
    maxCapacity: number;
    regularPrice: number;
    discount: number;
  };
};

async function Reservation({ cabin }: ReservationProps) {
  const [settings, bookedDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(cabin.id),
  ]);

  const session = await auth();

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-100 max-md:grid-cols-1">
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />
      {session?.user?.name ? (
        <ReservationForm
          cabin={cabin}
          user={{ name: session.user.name, image:session.user.image }}
        />
      ) : (
        <LoginMessage />
      )}
    </div>
  );
}

export default Reservation;
