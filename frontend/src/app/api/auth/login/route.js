import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function POST(request) {
  try {
    const body = await request.json();

    let data;
    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        return NextResponse.json(
          { message: err.message || "Login failed" },
          { status: res.status }
        );
      }
      data = await res.json();
    } catch (err) {
      // Mock fallback if backend is not running
      console.warn("Backend not reachable. Simulating login for testing.");
      data = {
        accessToken: "mock-access-token-" + Date.now(),
        refreshToken: "mock-refresh-token-" + Date.now(),
        user: { id: "1", email: body.email, name: "Test User" },
      };
    }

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
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
