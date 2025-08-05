import { Event } from "@/lib/schemas";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { format } from "date-fns";

export function EventCard({ event }: { event: Event }) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{event.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-sm mb-1">
          {format(new Date(event.start), "PPpp")} - {format(new Date(event.end), "PPpp")}
        </div>
        {event.location && <div className="text-xs mb-1">📍 {event.location}</div>}
        {event.description && <div className="text-xs">{event.description}</div>}
        <div className="mt-2 text-[10px] text-gray-500">Source: {event.source}</div>
      </CardContent>
    </Card>
  );
}
