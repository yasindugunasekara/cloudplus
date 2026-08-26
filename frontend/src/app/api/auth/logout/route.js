import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  // Clear both cookies
  response.cookies.delete("cloudpulse_access_token");
  response.cookies.delete("cloudpulse_refresh_token");

  return response;
}
