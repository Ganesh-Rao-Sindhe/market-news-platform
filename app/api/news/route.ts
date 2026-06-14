import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch(
    `https://finnhub.io/api/v1/news?category=general&token=${process.env.FINNHUB_API_KEY}`
  );

  const data = await res.json();

  return NextResponse.json(data);
}