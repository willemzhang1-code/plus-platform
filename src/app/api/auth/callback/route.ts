import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const roleHint = searchParams.get("role"); // passed from login/register for OAuth flows
  const redirect = searchParams.get("redirect") || "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      let role = user?.user_metadata?.role;

      // New OAuth user has no role yet — apply the hint from the login/register page
      if (!role && roleHint) {
        await supabase.auth.updateUser({ data: { role: roleHint } });
        role = roleHint;
      }

      if (role === "CREATOR") {
        return NextResponse.redirect(`${origin}/creator`);
      } else if (role === "ADMIN") {
        return NextResponse.redirect(`${origin}/admin`);
      }
      return NextResponse.redirect(`${origin}${redirect}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
