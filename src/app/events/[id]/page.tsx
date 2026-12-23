
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getEventById, getEventSessions } from "@/services/eventService";
import type { Event, Session } from "@/types/event";

export default function EventDetailsPage() {
  const params = useParams();
  const id = params.id as string;

  const [event, setEvent] = useState<Event | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const eventData = await getEventById(id);
        const sessionData = await getEventSessions(id);

        setEvent(eventData);
        setSessions(sessionData);
      } catch (error) {
        if (
          error instanceof Error &&
          error.message === "EVENT_NOT_FOUND"
        ) {
          setError("Event not found. Please check the event ID.");
        } else {
          setError("Could not load event details. Check your backend connection.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  if (loading) return <p className="status-message">Loading event...</p>;
  if (error) return <p className="status-message">{error}</p>;
  if (!event) return <p className="status-message">Event not found.</p>;

  return (
    <section className="details-container">
      <Link href="/events" className="back-link">← Back to Events</Link>

      <div className="details-card">
        <span className="event-category">{event.category}</span>
        <h1>{event.title}</h1>
        <p>{event.description}</p>

        <div className="event-info">
          <p><strong>Location:</strong> {event.location}</p>
          <p>
            <strong>Date:</strong>{" "}
            {new Date(event.eventDate).toLocaleString()}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            {event.isPublished ? "Published" : "Not Published"}
          </p>
        </div>
      </div>

      <h2>Event Sessions</h2>

      {sessions.length === 0 ? (
        <p>No sessions available for this event.</p>
      ) : (
        <div className="sessions-list">
          {sessions.map((session) => (
            <div className="session-card" key={session.id}>
              <h3>{session.title}</h3>
              <p>Room: {session.room}</p>
              <p>
                {new Date(session.startsAt).toLocaleString()} -{" "}
                {new Date(session.endsAt).toLocaleString()}
              </p>
              <Link href={`/events/${id}/sessions/${session.id}`}>
                View Session →
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
