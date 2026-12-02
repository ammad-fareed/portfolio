import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { site } from "../config/site";
import { contact, cta } from "../data/copy";
import { track, events } from "../lib/analytics";
import ContactForm from "./ContactForm";
import SocialLinks from "./SocialLinks";

function Contact() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`section contact-section${isVisible ? " is-visible" : ""}`}
      id="contact"
      ref={sectionRef}
    >
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> {contact.eyebrow}
          </p>
          <h2>{contact.title}</h2>
          <p>{contact.intro}</p>
          <a className="contact-email" href={`mailto:${site.email}`}>
            <Mail size={19} aria-hidden="true" />
            <span>{site.email}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <div className="contact-booking">
            <a
              className="button button-primary booking-link"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(events.bookCall, { location: "contact" })}
            >
              <CalendarDays size={18} aria-hidden="true" />
              {cta.booking}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="contact-links">
            <SocialLinks />
          </div>
        </div>
        <div className="contact-form-area">
          <ContactForm />
          <p className="contact-privacy">{contact.note}</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
