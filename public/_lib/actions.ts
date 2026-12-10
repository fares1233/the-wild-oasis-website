"use server";

import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { getBookings } from "./data-service";
import { redirect } from "next/navigation";

export async function updateGuest(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const nationalID = formData.get("nationalID");
  const [nationality, countryFlag] = String(formData.get("nationality")).split(
    "%",
  );

  if (typeof nationalID !== "string" || !/^[a-zA-Z0-9]{6,14}$/.test(nationalID))
    throw new Error("Please provide a valid national ID");

  const updateData = { nationality, countryFlag, nationalID };

  const { data, error } = await supabase
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId);

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }

  revalidatePath("/account/profile");
}

export async function createBooking(bookingData, formData: FormData) {
  const session = await auth();
  if (!session) throw new Error("you must be logged in");

  // Object.entries(formData.entries());

  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: String(formData.get("observations").slice(0, 1000)),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  const { error } = await supabase.from("bookings").insert([newBooking]);

  if (error) {
    throw new Error("Booking could not be created");
  }

  revalidatePath(`/cabins/${bookingData.cabinId}`);

  redirect("/cabins/thankyou");
}

export async function updateReservation(formData: FormData) {
  // authentication
  const session = await auth();
  if (!session) throw new Error("you must be logged in");

  const reservationId = Number(formData.get("reservationId"));
  const numGuests = Number(formData.get("numGuests"));
  const observations = String(formData.get("observations").slice(0, 1000));

  // authorization
  const guestBookinks = await getBookings(session.user.guestId);
  const guestBookingsIds = guestBookinks.map((booking) => booking.id);

  if (!guestBookingsIds.includes(reservationId))
    throw new Error("You are not allowed to delete this booking");

  // building update data
  const updateData = { numGuests, observations };

  // mutation
  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", reservationId);

  // error handling
  if (error) {
    throw new Error("Booking could not be updated");
  }

  revalidatePath("account/reservations");
  revalidatePath(`account/reservations/edit/${reservationId}`);

  redirect("/account/reservations");
}

// reservationId is the samething as bookingId ///////////////////////////////

export async function deleteReservation(bookingId: number) {
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  const guestBookinks = await getBookings(session.user.guestId);
  const guestBookingsIds = guestBookinks.map((booking) => booking.id);

  if (!guestBookingsIds.includes(bookingId))
    throw new Error("You are not allowed to delete this booking");

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  revalidatePath("/account/reservations");
}

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
