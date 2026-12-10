import { NextResponse } from "next/server";

export function proxy() {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|sw\\.js|offline(?:/)?$|manifest\\.webmanifest|favicon\\.ico|favicon\\.svg|apple-touch-icon\\.png|aura-design-192\\.png|aura-design-512\\.png|aura-design-192-maskable\\.png|aura-design-512-maskable\\.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
