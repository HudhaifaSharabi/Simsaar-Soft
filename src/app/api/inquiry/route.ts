import { NextResponse } from "next/server";

// In-memory rate limiting store
// This is a simple protection to prevent immediate abuse.
const rateLimitStore = new Map<string, { count: number; timestamp: number }>();

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5; // Max 5 requests per IP per 15 mins

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Protection
    const ip = req.headers.get("x-forwarded-for") || "unknown-ip";
    const now = Date.now();
    const store = rateLimitStore.get(ip);

    if (store) {
      if (now - store.timestamp < RATE_LIMIT_WINDOW_MS) {
        if (store.count >= MAX_REQUESTS_PER_WINDOW) {
          return NextResponse.json(
            { error: "Too many requests. Please try again later." },
            { status: 429 }
          );
        }
        store.count += 1;
      } else {
        // Reset window
        rateLimitStore.set(ip, { count: 1, timestamp: now });
      }
    } else {
      rateLimitStore.set(ip, { count: 1, timestamp: now });
    }

    // 2. Parse payload
    const body = await req.json();
    const { name, company, contact, services } = body;

    if (!name || !company || !contact || !services) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Convert services array to a comma-separated string if it's an array
    const servicesString = Array.isArray(services) ? services.join(", ") : services;

    // 3. Forward request to ERPNext API securely from the server
    // Building query parameters exactly as requested
    const url = new URL("http://erpsys.simsaarsoft.com/api/method/simsaar.api.create_website_inquiry");
    url.searchParams.append("name", name);
    url.searchParams.append("company", company);
    url.searchParams.append("contact", contact);
    url.searchParams.append("services", servicesString);

    const response = await fetch(url.toString(), {
      method: "POST", // POST is safer for creation, Frappe supports kwargs via query in POST
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`ERP API responded with status: ${response.status}`);
    }

    const data = await response.json();

    // 4. Return success to the client
    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.error("Inquiry Submission Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
