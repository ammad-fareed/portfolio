import { useEffect, useState } from "react";
import { ArrowDownRight } from "lucide-react";
import ScrollButton from "./ScrollButton";
import BookingLink from "./BookingLink";

function Hero() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () =>
      setPrefersReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  return (
    <section
      className={`hero section${prefersReducedMotion ? "" : " hero--video"}`}
      id="home"
    >
      {!prefersReducedMotion && (
        <video
          className="hero-background-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source
            src="/videos/Ammad_s_intro(720p).mp4"
            type="video/mp4"
          />
        </video>
      )}
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" /> SOFTWARE DEVELOPMENT
          </p>
          <h1>
            Ammad Fareed <span className="hero-divider">|</span>{" "}
            <em>Software Developer</em>
          </h1>
          <p className="hero-lead">
            I build web, mobile, and AI-powered software for businesses
            worldwide.
          </p>
          <p className="hero-description">
            From early-stage MVPs to production-ready SaaS, I help businesses
            turn ideas into reliable, scalable software.
          </p>
          <div className="hero-actions">
            <BookingLink />
            <ScrollButton
              className="button button-outline"
              targetId="portfolio"
            >
              View My Work <ArrowDownRight size={18} aria-hidden="true" />
            </ScrollButton>
          </div>
        </div>
        {/*
          Temporarily hidden; uncomment this figure block to restore the hero portrait.
          <figure className="hero-portrait">
            <img
              src="/images/ammad-fareed-portrait.webp"
              alt="Ammad Fareed, software developer."
              width="1000"
              height="1000"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero-portrait-caption">
              <span>Ammad Fareed</span>
              <span>Software Developer</span>
            </figcaption>
          </figure>
        */}
      </div>
    </section>
  );
}

export default Hero;
