
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createEvent } from "@/services/eventService";

export default function CreateEventPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    eventDate: "",
    category: "",
    isPublished: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await createEvent(form);
      setSuccess("Event created successfully!");

      setTimeout(() => router.push("/events"), 1000);
    } catch (error) {
      console.error("Create event error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="create-container">
      <h1>Create Campus Event</h1>
      <p>Fill in the information below to create an event.</p>

      <form className="create-form" onSubmit={handleSubmit}>
        <label>Event Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          placeholder="Enter event title"
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
          placeholder="Describe your event"
        />

        <label>Location</label>
        <input
          name="location"
          value={form.location}
          onChange={handleChange}
          required
          placeholder="Enter location"
        />

        <label>Event Date</label>
        <input
          type="datetime-local"
          name="eventDate"
          value={form.eventDate}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          required
          placeholder="Example: Technology"
        />

        <label className="publish-option">
          <input
            type="checkbox"
            name="isPublished"
            checked={form.isPublished}
            onChange={handleChange}
          />
          Publish event
        </label>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </section>
  );
}
