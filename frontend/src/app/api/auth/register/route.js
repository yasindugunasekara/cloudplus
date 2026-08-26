import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function POST(request) {
  try {
    const body = await request.json();

    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      return NextResponse.json(
        { message: err.message || "Registration failed" },
        { status: res.status }
      );
    }
    const data = await res.json();

    // Set HttpOnly Cookies
    const response = NextResponse.json({ user: data.user });

    // Access Token: 10 minutes
    response.cookies.set("cloudpulse_access_token", data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 10 * 60, // 10 minutes
      path: "/",
    });

    // Refresh Token: 7 days
    response.cookies.set("cloudpulse_refresh_token", data.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Register API Error:", error.message || error);
    return NextResponse.json(
      { message: error.message === "fetch failed" ? "Could not reach backend server on port 5000" : "Internal server error" },
      { status: 500 }
    );
  }
}
