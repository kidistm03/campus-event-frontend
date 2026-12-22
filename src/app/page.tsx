
import Link from "next/link";
import EventCard from "@/components/EventCard";
import { getUpcomingEvents } from "@/services/eventService";
import type { Event } from "@/types/event";
export default async function Home() {
  let events: Event[] = [];
  let error = "";

  try {
    events = await getUpcomingEvents();
  } catch {
    error = "Unable to load events. Please check your backend connection.";
  }

  return (
    <div className="home-page">

      {/* Welcome Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            YOUR CAMPUS, YOUR COMMUNITY
          </span>

          <h1>
            Discover What's <br />
            Happening on <span>Campus.</span>
          </h1>

          <p>
            Find workshops, technology events, seminars and
            exciting activities happening around your campus.
          </p>

          <Link href="/events" className="primary-button">
            Explore Events →
          </Link>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="events-section">

        <div className="section-heading">
          <div>
            <span className="section-label">DON'T MISS OUT</span>
            <h2>Upcoming Events</h2>
            <p>Explore what's coming up on campus.</p>
          </div>

          <Link href="/events" className="view-all">
            View All Events →
          </Link>
        </div>

        {error ? (
          <p className="error-message">{error}</p>
        ) : events.length === 0 ? (
          <p className="empty-message">
            No events found. Check back later!
          </p>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}

      </section>

    </div>
  );
}
