import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { NextRequest, NextResponse } from "next/server";
import { EventSchema } from "@/lib/schemas";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions as any);
  if (!session || !(session as any).accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const accessToken = (session as any).accessToken as string;
  console.log(accessToken);
  const now = new Date().toISOString();

  const res = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/primary/events?timeMin=${encodeURIComponent(
      now
    )}&maxResults=15&singleEvents=true&orderBy=startTime`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    }
  );

  if (!res.ok) {
    console.log(res);
    const errText = await res.text();
    if (res.status === 403 && errText.includes("has not been used in project")) {
        return NextResponse.json(
          { error: "Google Calendar API not enabled", details: errText },
          { status: 503 } // or 502/424 depending on your interpretation
        );
      }
    return NextResponse.json(
      { error: "Failed to fetch", details: errText },
      { status: 500 }
    );
  }

  const data = await res.json();
  const normalized = (data.items || [])
    .map((item: any) => {
      try {
        return EventSchema.parse({
          id: item.id,
          title: item.summary || "Untitled",
          start: item.start?.dateTime || item.start?.date,
          end: item.end?.dateTime || item.end?.date,
          location: item.location,
          description: item.description,
          source: "google",
        });
      } catch {
        return null;
      }
    })
    .filter((e: null): e is any => e !== null);

  return NextResponse.json({ events: normalized });
}
