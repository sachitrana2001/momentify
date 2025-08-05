"use client";

import { useQuery } from "@tanstack/react-query";
import { EventCard } from "./EventCard";
import { Button } from "@/components/ui/button";
import { useSession, signIn, signOut } from "next-auth/react";

async function fetchEvents() {
  const res = await fetch("/api/events");
  if (!res.ok) throw new Error("Failed to load events");
  return res.json();
}

export default function EventList() {
  const { data: session } = useSession();
  const { data, isLoading, error } = useQuery({
    queryKey: ["events"],
    queryFn: fetchEvents,
    enabled: !!session,
  });

  if (!session) {
    return (
      <div className="space-y-4">
        <div>Please sign in to see your calendar.</div>
        <Button onClick={() => signIn("google")}>Sign in with Google</Button>
      </div>
    );
  }

  if (isLoading) return <div>Loading events...</div>;
  if (error) return <div>Could not load events.</div>;

  return (
    <div className="space-y-4">
      {data.events.map((e: any) => (
        <EventCard key={e.id} event={e} />
      ))}
      {!data.events.length && <div>No upcoming events found.</div>}
      <div className="mt-4">
        <Button onClick={() => signOut()}>Sign out</Button>
      </div>
    </div>
  );
}
