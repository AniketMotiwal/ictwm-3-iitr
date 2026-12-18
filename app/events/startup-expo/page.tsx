import type { Metadata } from "next";
import EventLanding from "@/components/EventLanding";
import { conference, events } from "@/lib/siteData";

const event = events.find((e) => e.slug === "startup-expo")!;

export const metadata: Metadata = {
  title: `${event.title} | ${conference.shortName} | IIT Roorkee`,
  description: event.description,
};

export default function Page() {
  return <EventLanding event={event} />;
}
