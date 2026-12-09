import { Button } from "@/app/_components/UpdateProfileForm";
import { updateReservation } from "@/public/_lib/actions";
import { getBooking, getCabin } from "@/public/_lib/data-service";

type PageProps = {
  params: {
    reservationId: string;
  };
};

export async function generateMetadata({ params }: PageProps) {
  const { reservationId } = await params;

  return { title: `Reservation #${reservationId}` };
}

export default async function Page({ params }: PageProps) {
  const { reservationId } = await params;
  const reservation = await getBooking(reservationId);
  const { cabinId, id, guestId, observations, numGuests } = reservation;
  const { maxCapacity } = await getCabin(cabinId);
  console.log(reservation);

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-7">
        Edit Reservation #{reservationId}
      </h2>

      <form action={updateReservation} className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
        <input type="hidden" name="id" defaultValue={id} />
        <input type="hidden" name="guestId" defaultValue={guestId} />
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            defaultValue={numGuests}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            defaultValue={observations}
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          />
        </div>

        <div className="flex justify-end items-center gap-6">
          {/* <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
            Update reservation
          </button> */}
          <Button>Update reservation</Button>
        </div>
      </form>
    </div>
  );
}
