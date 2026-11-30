import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

const videoSource = "/videos/Ammad_s_intro(720p).mp4";

export default function WelcomeModal() {
  const dialogRef = useRef(null);
  const continueRef = useRef(null);
  const videoRef = useRef(null);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    continueRef.current?.focus();
  }, []);

  const closeDialog = () => dialogRef.current?.close();

  const handleClose = () => {
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  const handleDialogClick = (event) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  return (
    <dialog
      className="welcome-dialog"
      aria-labelledby="welcome-title"
      aria-describedby="welcome-description"
      onClick={handleDialogClick}
      onClose={handleClose}
      ref={dialogRef}
    >
      <div className="welcome-layout">
        <button
          className="welcome-close"
          type="button"
          aria-label="Close welcome message"
          onClick={closeDialog}
        >
          <X size={20} aria-hidden="true" />
        </button>
        <div className="welcome-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> WELCOME TO MY PORTFOLIO
          </p>
          <h2 className="welcome-title">
            Welcome to my <em>portfolio.</em>
          </h2>
          <p className="welcome-description" id="welcome-description">
            Thanks for stopping by. Make yourself at home as you explore the
            work, services, and ideas collected here.
          </p>
          <p className="welcome-note">
            I hope you find something inspiring—and perhaps the start of a
            great collaboration.
          </p>
          <button
            className="button button-primary welcome-continue"
            type="button"
            onClick={closeDialog}
            ref={continueRef}
          >
            Explore Portfolio <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
        <div className="welcome-media">
          <div className="welcome-media-label">
            <span>PERSONAL INTRODUCTION</span>
          </div>
          <video
            className="welcome-video"
            controls
            muted
            playsInline
            preload="metadata"
            ref={videoRef}
            onError={() => setVideoUnavailable(true)}
          >
            <source src={videoSource} type="video/mp4" />
            Your browser does not support embedded video.
          </video>
          {videoUnavailable && (
            <p className="welcome-video-note" role="status">
              The introduction video is currently unavailable.
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
