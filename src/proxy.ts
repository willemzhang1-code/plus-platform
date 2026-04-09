import { updateSession } from "@/lib/supabase/middleware";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    // Match protected and auth routes, skip static files and API
    "/dashboard/:path*",
    "/creator/:path*",
    "/admin/:path*",
    "/login",
    "/register/:path*",
  ],
};
