import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, Volume2, VolumeX } from "lucide-react";
import IntroVideo from "./IntroVideo";
import SectionLink from "./SectionLink";
import { hero, cta } from "../data/copy";
import { site } from "../config/site";
import { track, events } from "../lib/analytics";
import { usePrefersReducedMotion } from "../hooks/useMediaQuery";
import { useDeferredMedia } from "../hooks/useDeferredMedia";

const videoSource = "/videos/ammad-fareed-intro-720p.mp4";
const posterSource = "/images/hero-poster.webp";

function Hero() {
  const videoRef = useRef(null);
  // What the hero video was doing before the intro modal took over audio.
  const savedStateRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const showVideo = useDeferredMedia({ enabled: !prefersReducedMotion });

  /**
   * Spec item 1. The modal is the only place sound is expected, so when it
   * opens the hero video's state is saved and the element is muted and paused.
   * On close — whether by the X, the backdrop or Escape, all of which run this
   * same cleanup — playback resumes from the saved position, unmuted again if
   * it was unmuted before. If the browser refuses to play with sound, we fall
   * back to muted playback and leave the unmute button on screen so the
   * visitor can re-arm it with a gesture.
   */
  const handleIntroOpen = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      savedStateRef.current = {
        wasMuted: video.muted,
        currentTime: video.currentTime,
        wasPaused: video.paused,
      };
      video.muted = true;
      video.pause();
    }
    setIsMuted(true);
    setIsIntroOpen(true);
    track(events.introVideo);
  }, []);

  const handleIntroClose = useCallback(() => {
    setIsIntroOpen(false);

    const video = videoRef.current;
    const saved = savedStateRef.current;
    savedStateRef.current = null;
    if (!video) return;

    if (saved) {
      video.currentTime = saved.currentTime;
      video.muted = saved.wasMuted;
      setIsMuted(saved.wasMuted);
      if (saved.wasPaused) return;
    }

    const playback = video.play();
    playback?.catch(() => {
      // Autoplay with sound was blocked: mute, retry, keep the toggle visible.
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });
  }, []);

  // Keep the element in step with React state, including the first attach.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || isIntroOpen) return;
    video.muted = isMuted;
    const playback = video.play();
    playback?.catch(() => {
      if (video.muted) return;
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });
  }, [isIntroOpen, isMuted, showVideo]);

  return (
    <section
      className={`hero section hero--poster${showVideo ? " hero--video" : ""}`}
      id="home"
    >
      <img
        className="hero-poster"
        src={posterSource}
        srcSet="/images/hero-poster-768.webp 768w, /images/hero-poster.webp 1280w"
        sizes="100vw"
        alt="Ammad Fareed, full-stack software developer"
        width="1280"
        height="720"
        fetchPriority="high"
        decoding="async"
      />
      {showVideo && (
        <video
          className="hero-background-video"
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSource}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={videoSource} type="video/mp4" />
        </video>
      )}
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" /> {hero.eyebrow}
          </p>
          <h1 className="hero-h1">
            <span>{hero.headingName}</span>{" "}
            <em>{hero.headingRole}</em>
          </h1>
          <p className="hero-tagline">
            {hero.tagline[0]}
            <br />
            <span>{hero.tagline[1]}</span>
          </p>
          <p className="hero-subhead">{hero.subhead}</p>
          <div className="hero-actions">
            <a
              className="button button-primary booking-link"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track(events.bookCall, { location: "hero" })}
            >
              <CalendarDays size={18} aria-hidden="true" />
              {cta.pitch}
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <SectionLink className="button button-outline" targetId="portfolio">
              {cta.shipped}
            </SectionLink>
            <IntroVideo onOpen={handleIntroOpen} onClose={handleIntroClose} />
          </div>
          <ul className="hero-trust">
            {hero.trustLine.map((item, index) =>
              index === 0 ? (
                <li key={item}>
                  <a
                    href={site.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item}
                  </a>
                </li>
              ) : (
                <li key={item}>{item}</li>
              ),
            )}
          </ul>
        </div>
      </div>
      {showVideo && !isIntroOpen && (
        <button
          className="hero-video-toggle"
          type="button"
          aria-label={
            isMuted
              ? `${hero.soundOn} for the background video`
              : `${hero.soundOff} on the background video`
          }
          aria-pressed={!isMuted}
          onClick={() => setIsMuted((muted) => !muted)}
        >
          {isMuted ? (
            <VolumeX size={18} aria-hidden="true" />
          ) : (
            <Volume2 size={18} aria-hidden="true" />
          )}
          <span>{isMuted ? hero.soundOn : hero.soundOff}</span>
        </button>
      )}
    </section>
  );
}

export default Hero;
