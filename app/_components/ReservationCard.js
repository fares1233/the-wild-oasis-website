import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { format, formatDistance, isPast, isToday, parseISO } from "date-fns";
import DeleteReservation from "./DeleteReservation";
import Image from "next/image";
import Link from "next/link";

export const formatDistanceFromNow = (dateStr) =>
  formatDistance(parseISO(dateStr), new Date(), {
    addSuffix: true,
  }).replace("about ", "");

function ReservationCard({ booking, onDelete }) {
  const {
    id,
    guestId,
    startDate,
    endDate,
    numNights,
    totalPrice,
    numGuests,
    status,
    created_at,
    cabins: { name, image },
  } = booking;

  return (
    <div className="flex border border-primary-800 max-md:grid max-md:grid-cols-[6rem_minmax(0,1fr)]">
      <div className="relative h-32 aspect-square max-md:h-24">
        <Image
          src={image}
          alt={`Cabin ${name}`}
          fill
          className="object-cover border-r border-primary-800"
        />
      </div>

      <div className="flex-grow px-6 py-3 flex flex-col max-md:min-w-0 max-md:gap-1.5 max-md:px-2.5">
        <div className="flex items-center justify-between max-md:items-start max-md:gap-1.5">
          <h3 className="text-xl font-semibold max-md:min-w-0 max-md:wrap-break-word max-md:text-sm/5">
            {numNights} nights in Cabin {name}
          </h3>
          {isPast(new Date(startDate)) ? (
            <span className="bg-yellow-800 text-yellow-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm max-md:h-5 max-md:shrink-0 max-md:px-1.5 max-md:text-[10px]">
              past
            </span>
          ) : (
            <span className="bg-green-800 text-green-200 h-7 px-3 uppercase text-xs font-bold flex items-center rounded-sm max-md:h-5 max-md:shrink-0 max-md:px-1.5 max-md:text-[10px]">
              upcoming
            </span>
          )}
        </div>

        <p className="text-lg text-primary-300 max-md:wrap-break-word max-md:text-xs/4">
          {format(new Date(startDate), "EEE, MMM dd yyyy")} (
          {isToday(new Date(startDate))
            ? "Today"
            : formatDistanceFromNow(startDate)}
          ) &mdash; {format(new Date(endDate), "EEE, MMM dd yyyy")}
        </p>

        <div className="flex gap-5 mt-auto items-baseline max-md:flex-wrap max-md:gap-x-2 max-md:gap-y-0.5">
          <p className="text-xl font-semibold text-accent-400 max-md:text-base">${totalPrice}</p>
          <p className="text-primary-300">&bull;</p>
          <p className="text-lg text-primary-300 max-md:text-sm">
            {numGuests} guest{numGuests > 1 && "s"}
          </p>
          <p className="ml-auto text-sm text-primary-400 max-md:ml-0 max-md:basis-full max-md:text-xs/4">
            Booked {format(new Date(created_at), "EEE, MMM dd yyyy, p")}
          </p>
        </div>
      </div>

      <div className="flex flex-col border-l border-primary-800 w-[100px] max-md:col-span-2 max-md:w-full max-md:flex-row max-md:border-l-0 max-md:border-t max-md:empty:hidden">
        {!isPast(startDate) ? (
          <>
            <Link
              href={`/account/reservations/edit/${id}`}
              className="group flex items-center gap-2 uppercase text-xs font-bold text-primary-300 border-b border-primary-800 flex-grow px-3 max-md:min-h-11 max-md:flex-1 max-md:border-r max-md:border-b-0 hover:bg-accent-600 transition-colors hover:text-primary-900"
            >
              <PencilSquareIcon className="h-5 w-5 text-primary-600 group-hover:text-primary-800 transition-colors" />
              <span className="mt-1">Edit</span>
            </Link>
            <DeleteReservation onDelete={onDelete} bookingId={id} />
          </>
        ) : null}
      </div>
    </div>
  );
}

export default ReservationCard;
