import { useRef, useState } from "react";
import { Play, X } from "lucide-react";

const videoSource = "/videos/Ammad_s_intro(720p).mp4";

export default function IntroVideo() {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [playbackError, setPlaybackError] = useState(false);

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;

    dialog.showModal();
    const playback = videoRef.current?.play();
    playback?.catch(() => setPlaybackError(true));
  };

  const closeDialog = () => dialogRef.current?.close();

  const handleClose = () => {
    videoRef.current?.pause();
    if (videoRef.current) videoRef.current.currentTime = 0;
    setPlaybackError(false);
  };

  const handleDialogClick = (event) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  return (
    <>
      <button
        className="button button-outline"
        type="button"
        aria-haspopup="dialog"
        aria-controls="intro-video-dialog"
        onClick={openDialog}
      >
        <Play size={17} fill="currentColor" aria-hidden="true" />
        Watch Intro
      </button>
      <dialog
        className="intro-video-dialog"
        id="intro-video-dialog"
        aria-labelledby="intro-video-title"
        onClick={handleDialogClick}
        onClose={handleClose}
        ref={dialogRef}
      >
        <div className="intro-video-header">
          <div className="intro-video-heading">
            <p className="eyebrow">
              <span className="eyebrow-line" /> INTRODUCTION
            </p>
            <h2 id="intro-video-title">Meet Ammad Fareed</h2>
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
          preload="metadata"
          ref={videoRef}
          onError={() => setPlaybackError(true)}
        >
          <source src={videoSource} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
        {playbackError && (
          <p className="intro-video-message" role="status">
            The video could not start automatically. Use the player controls to
            try again.
          </p>
        )}
      </dialog>
    </>
  );
}
