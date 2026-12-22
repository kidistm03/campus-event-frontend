
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getSessionById } from "@/services/eventService";
import type { Session } from "@/types/event";

export default function SessionDetailsPage() {
  const params = useParams();
  const eventId = params.id as string;
  const sessionId = params.sessionId as string;

  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getSessionById(eventId, sessionId)
      .then(setSession)
      .catch(() => setError("Could not load session details."))
      .finally(() => setLoading(false));
  }, [eventId, sessionId]);

  if (loading) return <p className="status-message">Loading session...</p>;
  if (error) return <p className="status-message">{error}</p>;
  if (!session) return <p className="status-message">Session not found.</p>;

  return (
    <section className="details-container">
      <Link href={`/events/${eventId}`} className="back-link">
        ← Back to Event
      </Link>

      <div className="details-card">
        <h1>{session.title}</h1>
        <p><strong>Room:</strong> {session.room}</p>
        <p>
          <strong>Starts:</strong>{" "}
          {new Date(session.startsAt).toLocaleString()}
        </p>
        <p>
          <strong>Ends:</strong>{" "}
          {new Date(session.endsAt).toLocaleString()}
        </p>
      </div>
    </section>
  );
}
