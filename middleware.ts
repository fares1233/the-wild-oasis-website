// import { NextRequest, NextResponse } from "next/server";

import { auth } from "@/public/_lib/auth"

// export function middleware(request: NextRequest) {
//     console.log(request);

//     return NextResponse.redirect(new URL('/about', request.url));
// }

export const middleware = auth;

export const config = {
  matcher: ['/account'],
}