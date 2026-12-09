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

export async function updateReservation(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error("you must be logged in");

  const id = Number(formData.get("id"));
  const numGuests = Number(formData.get("numGuests"));
  const guestId = Number(formData.get("guestId"));
  const observations = String(formData.get("observations"));

  if (guestId !== session.user.guestId)
    throw new Error("You are not allowed to update this booking");

  const updateData = { numGuests, observations };

  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", id);

  if (error) {
    throw new Error("Booking could not be updated");
  }

  revalidatePath("account/reservations");
  redirect("/account/reservations");
}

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
