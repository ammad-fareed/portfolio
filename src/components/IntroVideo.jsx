import { useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, Play, X } from "lucide-react";
import { introVideo, cta } from "../data/copy";
import { site } from "../config/site";
import { track, events } from "../lib/analytics";

const videoSource = "/videos/ammad-fareed-intro-720p.mp4";
const posterSource = "/images/hero-poster.webp";

/**
 * Intro video modal.
 *
 * `<dialog showModal()>` gives us the focus trap, the Escape key and the
 * backdrop for free, and restores focus to the trigger on close. All three
 * close paths (the X, a backdrop click, Escape) end in the native `close`
 * event, so `handleClose` is the single cleanup point — it pauses this video
 * and hands audio back to the hero through `onClose`.
 *
 * The file is only attached once the dialog has been opened, so the modal
 * costs nothing on first load.
 */
export default function IntroVideo({ onOpen, onClose }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [hasOpened, setHasOpened] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    setHasOpened(true);
    onOpen?.();
    dialog.showModal();

    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    video.play()?.catch(() => {
      // Sound was blocked: play muted rather than not at all.
      video.muted = true;
      video.play().catch(() => setPlaybackError(true));
    });
  };

  const closeDialog = () => dialogRef.current?.close();

  const handleClose = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    setPlaybackError(false);
    onClose?.();
  };

  return (
    <>
      <button
        className="button button-ghost intro-video-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls="intro-video-dialog"
        onClick={openDialog}
      >
        <Play size={17} fill="currentColor" aria-hidden="true" />
        {cta.intro}
      </button>
      <dialog
        className="intro-video-dialog"
        id="intro-video-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-video-title"
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
        onClose={handleClose}
        ref={dialogRef}
      >
        <div className="intro-video-header">
          <div className="intro-video-heading">
            <p className="eyebrow">
              <span className="eyebrow-line" /> {introVideo.eyebrow}
            </p>
            <h2 id="intro-video-title">{introVideo.title}</h2>
          </div>
          <button
            className="intro-video-close"
            type="button"
            aria-label="Close video"
            onClick={closeDialog}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <video
          className="intro-video-player"
          controls
          playsInline
          preload="none"
          poster={posterSource}
          ref={videoRef}
          onError={() => setPlaybackError(true)}
        >
          {hasOpened && <source src={videoSource} type="video/mp4" />}
          Your browser does not support embedded video.
        </video>
        {playbackError && (
          <p className="intro-video-message" role="status">
            The video could not start automatically. Use the player controls to
            try again.
          </p>
        )}
        <div className="intro-video-footer">
          <a
            className="button button-primary"
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(events.bookCall, { location: "intro-modal" })}
          >
            <CalendarDays size={18} aria-hidden="true" />
            {cta.pitch}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </dialog>
    </>
  );
}
