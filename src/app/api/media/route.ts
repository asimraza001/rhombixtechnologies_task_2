import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") || "eminem";
  const index = searchParams.get("index") || "0"; // <-- include index

  try {
    const res = await fetch(
      `https://api.deezer.com/search?q=${query}&index=${index}`
    );
    const data = await res.json();

    return NextResponse.json(data.data || []);
  } catch (error) {
    console.error("Error fetching Deezer data:", error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}
