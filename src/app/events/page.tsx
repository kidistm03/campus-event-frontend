
"use client";

import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";
import { getEvents } from "@/services/eventService";
import type { Event, PaginatedEvents } from "@/types/event";

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [sortBy, setSortBy] = useState("eventDate");
  const [order, setOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        const params: Record<string, string> = {
          page: String(page),
          limit: "6",
          sortBy,
          order,
        };

        if (category) params.category = category;
        if (location) params.location = location;
        if (status) params.isPublished = status;

        const data: PaginatedEvents = await getEvents(params);

        setEvents(data.items);
        setTotalPages(data.totalPages || 1);
      } catch {
        setError("Unable to load events. Check your backend connection.");
        setEvents([]);
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, [page, category, location, status, sortBy, order]);

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  function resetFilters() {
    setSearch("");
    setCategory("");
    setLocation("");
    setStatus("");
    setSortBy("eventDate");
    setOrder("asc");
    setPage(1);
  }

  return (
    <div className="events-page">

      <section className="page-banner">
        <span>EXPLORE CAMPUS</span>
        <h1>All Campus Events</h1>
        <p>Discover workshops, seminars and activities happening around you.</p>
      </section>

      <section className="events-section">

        <div className="filter-panel">
          <input
            type="text"
            placeholder="Search event by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <input
            type="text"
            placeholder="Filter by category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
          />

          <input
            type="text"
            placeholder="Filter by location"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setPage(1);
            }}
          />

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All publication statuses</option>
            <option value="true">Published</option>
            <option value="false">Unpublished</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="eventDate">Sort by date</option>
            <option value="title">Sort by title</option>
          </select>

          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>

          <button className="reset-button" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>

        <div className="results-heading">
          <h2>Explore Events</h2>
          <span>{filteredEvents.length} events on this page</span>
        </div>

        {loading ? (
          <p className="empty-message">Loading events...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : filteredEvents.length === 0 ? (
          <p className="empty-message">
            No events found. Check back later!
          </p>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              ← Previous
            </button>

            <span>Page {page} of {totalPages}</span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next →
            </button>
          </div>
        )}

      </section>
    </div>
  );
}
