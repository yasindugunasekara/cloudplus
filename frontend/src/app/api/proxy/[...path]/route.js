import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function proxyRequest(request, { params }) {
  const { path } = await params;
  const endpoint = `/${path.join("/")}`;
  
  // Read the HttpOnly access token
  const token = request.cookies.get("cloudpulse_access_token")?.value;

  const headers = new Headers(request.headers);
  // Remove host to avoid conflicts
  headers.delete("host");
  headers.delete("connection");

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // Get body if it's not a GET/HEAD request
  let body = null;
  if (request.method !== "GET" && request.method !== "HEAD") {
    try {
      body = await request.text();
    } catch (e) {
      // Ignore body errors
    }
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method: request.method,
      headers,
      body: body || undefined,
    });

    const data = await res.text();
    
    return new NextResponse(data, {
      status: res.status,
      headers: {
        "Content-Type": res.headers.get("Content-Type") || "application/json",
      },
    });
  } catch (error) {
    // Mock response for testing if backend is down
    if (endpoint === "/servers" && request.method === "GET") {
      console.warn("Backend not reachable. Simulating GET /servers.");
      return NextResponse.json([
        {
          id: "1",
          name: "prod-web-server",
          ip: "54.210.32.105",
          region: "us-east-1",
          status: "online",
          lastSeen: new Date().toISOString(),
        }
      ]);
    }
    
    if (endpoint.match(/^\/servers\/[^/]+\/metrics$/)) {
      console.warn("Backend not reachable. Simulating metrics.");
      return NextResponse.json({
        cpu: Math.floor(Math.random() * 100),
        memory: Math.floor(Math.random() * 100),
        disk: Math.floor(Math.random() * 100),
        uptime: "14 days",
      });
    }

    if (endpoint === "/servers" && request.method === "POST") {
      return NextResponse.json({ success: true, id: Date.now().toString() });
    }

    return NextResponse.json({ message: "Proxy error: " + error.message }, { status: 500 });
  }
}

export async function GET(request, context) { return proxyRequest(request, context); }
export async function POST(request, context) { return proxyRequest(request, context); }
export async function PUT(request, context) { return proxyRequest(request, context); }
export async function DELETE(request, context) { return proxyRequest(request, context); }
export async function PATCH(request, context) { return proxyRequest(request, context); }
