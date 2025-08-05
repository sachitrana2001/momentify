import EventList from "@/components/EventList";

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">Momentify</h1>
      <p className="text-muted-foreground">
        Smart personalized calendar powered by your schedule and AI.
      </p>
      <EventList />
    </main>
  );
}
