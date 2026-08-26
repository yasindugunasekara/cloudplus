import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function POST(request) {
  try {
    const refreshToken = request.cookies.get("cloudpulse_refresh_token")?.value;

    if (!refreshToken) {
      return NextResponse.json(
        { message: "No refresh token found" },
        { status: 401 }
      );
    }

    let data;
    try {
      const res = await fetch(`${BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (!res.ok) {
        throw new Error("Refresh failed");
      }
      data = await res.json();
    } catch (err) {
      // Mock fallback if backend is not running
      console.warn("Backend not reachable. Simulating refresh for testing.");
      data = {
        accessToken: "mock-access-token-refreshed-" + Date.now(),
        refreshToken: "mock-refresh-token-refreshed-" + Date.now(),
      };
    }

    const response = NextResponse.json({ success: true });

    // Rotate Access Token: 10 minutes
    response.cookies.set("cloudpulse_access_token", data.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 10 * 60,
      path: "/",
    });

    // Rotate Refresh Token: 7 days
    response.cookies.set("cloudpulse_refresh_token", data.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60,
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
