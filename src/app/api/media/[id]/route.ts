import { NextResponse } from "next/server";

interface MediaParams {
  params: { id: string };
}

export async function GET(request: Request, { params }: MediaParams) {
  try {
    const { id } = await params;
    const res = await fetch(`https://api.deezer.com/track/${id}`);

    if (!res.ok) {
      return NextResponse.json(
        { error: "Failed to fetch media" },
        { status: 500 }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching single media:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
