# The Wild Oasis — Website

A customer-facing web application for **The Wild Oasis**, a luxury cabin hotel in the Italian Dolomites. Built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4**, **Supabase**, and **NextAuth.js (Auth.js v5)**.

## Features

- **Home (`/`)**: Full-screen hero landing page with optimized Next.js imagery and quick navigation to explore cabins.
- **Cabins Catalog (`/cabins`)**: Displays available cabins fetched from Supabase with URL-based capacity filtering (`all`, `small` 1–3 guests, `medium` 4–7 guests, `large` 8–12 guests) and `Suspense` loading states.
- **Cabin Details & Booking UI (`/cabins/[cabinId]`)**: Static-generated cabin pages (`generateStaticParams` & `generateMetadata`) featuring an interactive date-range picker (`react-day-picker`), shared reservation state (`ReservationContext` + `ReservationReminder`), and reservation form.
- **About (`/about`)**: Overview of The Wild Oasis with dynamic cabin count from Supabase and daily ISR (`revalidate = 86400`).
- **Guest Area (`/account`)**: Dedicated account layout with side navigation (`/account`, `/account/reservations`, `/account/profile`), country selector, and profile/reservation management UI.
- **API Routes**:
  - `GET /api/cabins/[cabinId]` — Returns cabin details and booked dates.
  - `GET / POST /api/auth/[...nextauth]` — Auth.js handler configured with Google OAuth.

## Tech Stack

- **Framework**: Next.js 16 (`App Router`, Turbopack) & React 19
- **Language**: TypeScript & JavaScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) + `Josefin Sans` (`next/font/google`)
- **Database / Backend**: Supabase (`@supabase/supabase-js`)
- **Authentication**: NextAuth.js v5 (`next-auth@5.0.0-beta.32`) with Google Provider
- **UI & Dates**: `@heroicons/react`, `react-day-picker`, `date-fns`

## Project Structure

```text
├── app/
│   ├── _components/        # Reusable UI and client/server components
│   ├── _styles/            # Global Tailwind CSS configuration & styles
│   ├── about/              # About page
│   ├── account/            # Guest area layout, profile, and reservations pages
│   ├── api/
│   │   ├── auth/[...nextauth]/
│   │   └── cabins/[cabinId]/
│   ├── cabins/             # Cabins list and [cabinId] detail routes
│   ├── layout.tsx          # Root layout & metadata
│   └── page.tsx            # Home page
├── public/
│   ├── _lib/               # Supabase client, data service, and NextAuth config
│   └── *.jpg / *.png       # Static images & logo
├── starter/                # Course starter reference files
└── next.config.mjs         # Next.js configuration (Supabase remote image pattern)
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/fares1233/the-wild-oasis-website.git
cd the-wild-oasis-website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root (ignored by Git) and add the following variables:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_key

NEXTAUTH_URL=http://localhost:3000/
NEXTAUTH_SECRET=your_nextauth_secret

AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run prod` | Build and start the production server |
| `npm run lint` | Run ESLint across the project |
