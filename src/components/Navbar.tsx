
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        Campus<span>Events.</span>
      </Link>

      <div className="nav-links">
        <Link href="/">Home</Link>
        <Link href="/events">Events</Link>
        <Link href="/create-event" className="nav-button">
          + Create Event
        </Link>
      </div>
    </nav>
  );
}
