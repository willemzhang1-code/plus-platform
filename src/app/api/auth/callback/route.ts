import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirect = searchParams.get("redirect") || "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Get user role and redirect accordingly
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const role = user?.user_metadata?.role;

      if (role === "CREATOR") {
        return NextResponse.redirect(`${origin}/creator`);
      } else if (role === "ADMIN") {
        return NextResponse.redirect(`${origin}/admin`);
      }
      return NextResponse.redirect(`${origin}${redirect}`);
    }
  }

  // Auth code error — redirect to login
  return NextResponse.redirect(`${origin}/login?error=auth`);
}
