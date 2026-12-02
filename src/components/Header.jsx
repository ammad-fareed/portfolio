import { useEffect, useState } from "react";
import { ChevronRight, FileText, Menu, X } from "lucide-react";
import { navigation, resumeUrl, resumeAvailable } from "../data/navigation";
import { cta } from "../data/copy";
import { site } from "../config/site";
import { track, events } from "../lib/analytics";
import SectionLink from "./SectionLink";

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const resumeLink = resumeAvailable ? (
    <a
      href={resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track(events.resume, { location: "header" })}
    >
      Resume (PDF)
      <span className="visually-hidden"> (PDF, opens in a new tab)</span>
    </a>
  ) : null;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <SectionLink
          className="brand"
          targetId="home"
          onClick={() => setOpen(false)}
          aria-label="Ammad Fareed, home"
        >
          <img
            className="brand-mark"
            src="/images/brand-mark.webp"
            alt=""
            width="42"
            height="42"
          />
          <span className="brand-name">Ammad Fareed</span>
        </SectionLink>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(([label, id]) => (
            <SectionLink
              className={active === id ? "is-active" : ""}
              targetId={id}
              aria-current={active === id ? "location" : undefined}
              key={id}
            >
              {label}
            </SectionLink>
          ))}
          {resumeLink}
          <a
            className="button button-primary header-cta"
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(events.bookCall, { location: "header" })}
          >
            {cta.talk}
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav ${open ? "is-open" : ""}`}
        aria-label="Mobile navigation"
        inert={!open}
      >
        {navigation.map(([label, id]) => (
          <SectionLink targetId={id} onClick={() => setOpen(false)} key={id}>
            {label}
            <ChevronRight size={17} aria-hidden="true" />
          </SectionLink>
        ))}
        {resumeAvailable && (
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              setOpen(false);
              track(events.resume, { location: "mobile-nav" });
            }}
          >
            Resume (PDF)
            <FileText size={16} aria-hidden="true" />
          </a>
        )}
        <a
          className="button button-primary mobile-nav-cta"
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            setOpen(false);
            track(events.bookCall, { location: "mobile-nav" });
          }}
        >
          {cta.talk}
        </a>
      </nav>
    </header>
  );
}

export default Header;
