import { ArrowUpRight, CalendarDays } from "lucide-react";
import { site } from "../config/site";

export default function BookingLink() {
  return (
    <a
      className="button button-primary booking-link"
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Schedule a call (opens Calendly in a new tab)"
    >
      <CalendarDays size={18} aria-hidden="true" />
      Schedule a Call
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}
