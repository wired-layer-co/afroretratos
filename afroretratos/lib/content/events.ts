import raw from "@/content/events.json";
import type { EventStatus, PublicEvent } from "@/lib/types";

type RawImage = {
  kind: "cover" | "gallery";
  position: number;
  src: string;
};

type RawEvent = {
  id: string;
  slug: string;
  title: string;
  description: string;
  coverImage: string | null;
  startsAt: string;
  endsAt: string | null;
  venue: string;
  location: string;
  status: EventStatus;
  images: RawImage[];
};

const source = raw as RawEvent[];

export type SiteEventImage = {
  kind: "cover" | "gallery";
  position: number;
  src: string;
};

/**
 * Conteudo congelado no build: esta vitrine nao consulta banco nem APIs.
 * Para atualizar, regenere content/events.json e as fotos em public/eventos/.
 */
export function displayStatus(event: { status: EventStatus; startsAt: string }): EventStatus {
  if (event.status === "cancelled") return "cancelled";
  return new Date(event.startsAt).getTime() < Date.now() ? "finished" : "upcoming";
}

export function listEvents(): PublicEvent[] {
  return source
    .map((event) => ({
      id: event.id,
      slug: event.slug,
      title: event.title,
      description: event.description,
      coverImage: event.coverImage,
      startsAt: event.startsAt,
      endsAt: event.endsAt,
      venue: event.venue,
      location: event.location,
      status: displayStatus(event),
    }))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
}

export function getEventBySlug(slug: string): PublicEvent | null {
  return listEvents().find((event) => event.slug === slug) ?? null;
}

export function listEventImages(eventId: string): SiteEventImage[] {
  const event = source.find((item) => item.id === eventId);
  return event ? [...event.images].sort((a, b) => a.position - b.position) : [];
}

export function splitEvents(events: PublicEvent[]): { upcoming: PublicEvent[]; past: PublicEvent[] } {
  const upcoming: PublicEvent[] = [];
  const past: PublicEvent[] = [];
  for (const event of events) {
    const isFuture = new Date(event.startsAt).getTime() >= Date.now();
    if (event.status === "upcoming" || (event.status === "cancelled" && isFuture)) {
      upcoming.push(event);
    } else {
      past.push(event);
    }
  }
  past.reverse();
  return { upcoming, past };
}
