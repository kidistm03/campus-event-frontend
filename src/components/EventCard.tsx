
import Link from "next/link";
import type { Event } from "@/types/event";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  return (
    <div className="event-card">
      <div className="event-category">
        {event.category}
      </div>

      <h3>{event.title}</h3>

      <p>{event.description}</p>

      <div className="event-info">
        <span>📍 {event.location}</span>

        <span>
          📅 {new Date(event.eventDate).toLocaleDateString()}
        </span>
      </div>

      <div className="event-bottom">
        <span className={event.isPublished ? "published" : "unpublished"}>
          {event.isPublished ? "Published" : "Unpublished"}
        </span>

        <Link href={`/events/${event.id}`} className="details-link">
          View Details →
        </Link>
      </div>
    </div>
  );
}
