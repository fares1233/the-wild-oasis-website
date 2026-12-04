import {
  getBookedDatesByCabinId,
  getSettings,
} from "@/public/_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";

type ReservationProps = {
  cabin: {
    id: number;
    maxCapacity: number;
  };
};

async function Reservation({ cabin }: ReservationProps) {
  const [settings, bookedDates] = await Promise.all([
    getSettings(),
    getBookedDatesByCabinId(cabin.id),
  ]);

  return (
    <div className="grid grid-cols-2 border border-primary-800 min-h-100">
      <DateSelector
        settings={settings}
        bookedDates={bookedDates}
        cabin={cabin}
      />
      <ReservationForm cabin={cabin} />
    </div>
  );
}

export default Reservation;
