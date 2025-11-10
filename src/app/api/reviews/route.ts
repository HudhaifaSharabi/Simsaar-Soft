import { NextResponse } from "next/server";
import {
  addReview,
  calculateStats,
  getReviewsSnapshot,
} from "@/lib/reviews";

export const dynamic = "force-dynamic";

export async function GET() {
  const items = getReviewsSnapshot();
  const stats = calculateStats(items);
  return NextResponse.json({ items, stats });
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const name = String(payload.name ?? "").trim();
    const message = String(payload.message ?? "").trim();
    const rating = Number(payload.rating ?? 0);

    if (!name || !message) {
      return NextResponse.json(
        { error: "name_and_message_required" },
        { status: 400 }
      );
    }

    if (Number.isNaN(rating)) {
      return NextResponse.json(
        { error: "invalid_rating" },
        { status: 400 }
      );
    }

    const review = addReview({
      name,
      company: payload.company,
      email: payload.email,
      rating,
      message,
      locale: payload.locale === "en" ? "en" : "ar",
    });

    const stats = calculateStats();

    return NextResponse.json({ item: review, stats }, { status: 201 });
  } catch (error) {
    console.error("[reviews:POST]", error);
    return NextResponse.json(
      { error: "unknown_error" },
      { status: 500 }
    );
  }
}

