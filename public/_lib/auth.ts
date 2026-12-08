import NextAuth, { type DefaultSession } from "next-auth";
import Google from "next-auth/providers/google";
import { createGuest, getGuest } from "./data-service";

declare module "next-auth" {
  interface Session {
    user: {
      guestId?: number;
    } & DefaultSession["user"];
  }
}

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  providers: [Google],

  // this is for authorization
  callbacks: {
    authorized({ auth, request }) {
      return !!auth?.user;
    },

    // this signin callback to handle the users in the backend if it exist will return and if not will create a new user
    async signIn({ user, account, profile }) {
      try {
        const existingGuest = await getGuest(user.email);

        if (!existingGuest)
          await createGuest({ email: user.email, fullName: user.name });

        return true;
      } catch {
        return false;
      }
    },

    async session({ session, user }) {
      const guest = await getGuest(session.user.email);
      session.user.guestId = guest.id;

      return session;
    },
  },

  // this is for directing the authintication to our custom login page insted of the default one
  pages: {
    signIn: "/login",
  },
});
