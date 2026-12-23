
import type {
  Event,
  Session,
  PaginatedEvents,
} from "@/types/event";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_URL) {
  throw new Error("API URL is not configured");
}

// Get all events with optional filters
export async function getEvents(
  params?: Record<string, string>
): Promise<PaginatedEvents> {
  const query = new URLSearchParams(params);

  const response = await fetch(
    `${API_URL}/events?${query.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch events");
  }

  return response.json();
}

// Get upcoming events
export async function getUpcomingEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/events/upcoming`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch upcoming events");
  }

  return response.json();
}

// Get one event by ID
export async function getEventById(id: string): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    throw new Error("EVENT_NOT_FOUND");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch event");
  }

  return response.json();
}

// Get sessions belonging to an event
export async function getEventSessions(
  id: string
): Promise<Session[]> {
  const response = await fetch(`${API_URL}/events/${id}/sessions`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch sessions");
  }

  return response.json();
}

// Create a new event
export async function createEvent(
  event: Omit<Event, "id">
): Promise<Event> {
  const response = await fetch(`${API_URL}/events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    const errorMessage = await response.text();

    throw new Error(
      `Error ${response.status}: ${errorMessage}`
    );
  }

  return response.json();
}
export async function getSessionById(
  eventId: string,
  sessionId: string
): Promise<Session> {
  const response = await fetch(
    `${API_URL}/events/${eventId}/sessions/${sessionId}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch session details");
  }

  return response.json();
}