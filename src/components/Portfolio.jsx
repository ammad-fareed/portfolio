import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/projects";
import { portfolio } from "../data/copy";
import { track, events } from "../lib/analytics";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";
import CaseStudyModal from "./CaseStudyModal";
import {
  usePrefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "../hooks/useMediaQuery";

const carouselSpeed = 42;
const caseHash = (slug) => `case-${slug}`;

/**
 * The looping carousel needs three copies of the list, but only the first is
 * rendered on the server: the prerendered HTML then carries each project once
 * (no triplicated text for crawlers to wade through) and hydration has a third
 * of the nodes to adopt. The clones are added in an effect, after mount.
 */
const buildSlides = (copies) =>
  Array.from({ length: copies }, (_, copy) =>
    projects.map((project, index) => ({
      key: `copy-${copy}-${project.slug}`,
      project,
      projectIndex: index,
    })),
  ).flat();

function Portfolio() {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const cycleWidthRef = useRef(0);
  const slideStepRef = useRef(0);
  const offsetRef = useRef(0);
  const lastFrameRef = useRef(null);
  const manualUntilRef = useRef(0);
  const manualTransitionRef = useRef(null);
  const pendingWrapRef = useRef(0);
  const isPointerInteractionRef = useRef(false);
  const isTouchingRef = useRef(false);
  const [activeStart, setActiveStart] = useState(0);
  const [hasPartialSlide, setHasPartialSlide] = useState(false);
  const [isManualMoving, setIsManualMoving] = useState(false);
  const [visibleCount, setVisibleCount] = useState(2);
  // 1 while prerendering and during hydration, 3 once the carousel is live.
  const [copies, setCopies] = useState(1);
  const [hasFocus, setHasFocus] = useState(false);
  // Autoplay pauses while the pointer is over the carousel, so the cards (and
  // the case-study buttons on them) are never a moving target.
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  // Slug of the open case study, or null. The carousel stops scrolling while a
  // case study is open so the page behind the dialog stays still.
  const [openCaseStudy, setOpenCaseStudy] = useState(null);
  const caseStudyRefs = useRef(new Map());
  const openSlugRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const updateActiveSlides = useCallback((offset) => {
    const step = slideStepRef.current;
    if (!step) return;

    const nextStart = Math.floor(offset / step);
    const nextHasPartialSlide = offset % step > 1;
    setActiveStart((current) =>
      current === nextStart ? current : nextStart,
    );
    setHasPartialSlide((current) =>
      current === nextHasPartialSlide ? current : nextHasPartialSlide,
    );
  }, []);

  const moveBy = useCallback(
    (direction) => {
      const cycleWidth = cycleWidthRef.current;
      const step = slideStepRef.current;
      const track = trackRef.current;
      if (!track || !cycleWidth || !step) return;

      const nextOffset = offsetRef.current + direction * step;
      pendingWrapRef.current =
        nextOffset < cycleWidth
          ? cycleWidth
          : nextOffset >= cycleWidth * 2
            ? -cycleWidth
            : 0;
      offsetRef.current = nextOffset;
      manualUntilRef.current = performance.now() + 420;
      lastFrameRef.current = null;
      setIsManualMoving(true);
      track.classList.add("is-manually-moving");
      track.style.transform = `translate3d(-${nextOffset}px, 0, 0)`;
      updateActiveSlides(nextOffset);

      window.clearTimeout(manualTransitionRef.current);
      manualTransitionRef.current = window.setTimeout(() => {
        track.classList.remove("is-manually-moving");
        if (pendingWrapRef.current) {
          track.classList.add("is-resetting");
          offsetRef.current += pendingWrapRef.current;
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
          updateActiveSlides(offsetRef.current);
          requestAnimationFrame(() => track.classList.remove("is-resetting"));
          pendingWrapRef.current = 0;
        }
        lastFrameRef.current = null;
        setIsManualMoving(false);
      }, 420);
    },
    [updateActiveSlides],
  );

  // Deliberate: the clones must appear only after hydration has matched the
  // single-copy markup that was prerendered.
  // oxlint-disable-next-line react/set-state-in-effect
  useEffect(() => setCopies(3), []);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 600px)");
    const updateVisibleCount = (event) =>
      setVisibleCount(event.matches ? 1 : 2);

    updateVisibleCount(mobileQuery);
    mobileQuery.addEventListener("change", updateVisibleCount);
    return () => mobileQuery.removeEventListener("change", updateVisibleCount);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Touch swipe: let mobile users drag left/right to change slides.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;

    const onTouchStart = (event) => {
      if (event.touches.length !== 1) {
        tracking = false;
        isTouchingRef.current = false;
        return;
      }
      const touch = event.touches[0];
      if (!touch) return;
      startX = touch.clientX;
      startY = touch.clientY;
      tracking = true;
      isTouchingRef.current = true;
    };

    const onTouchMove = (event) => {
      if (!tracking) return;
      if (event.touches.length !== 1) {
        tracking = false;
        isTouchingRef.current = false;
        return;
      }
      const dx = event.touches[0].clientX - startX;
      const dy = event.touches[0].clientY - startY;
      // If the gesture is more horizontal than vertical, prevent page scroll.
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
        event.preventDefault();
      }
    };

    const onTouchEnd = (event) => {
      if (!tracking) return;
      tracking = false;
      isTouchingRef.current = false;
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;
      const swipeThreshold = Math.min(
        36,
        Math.max(20, viewport.clientWidth * 0.06),
      );
      if (Math.abs(dx) >= swipeThreshold && Math.abs(dx) > Math.abs(dy)) {
        moveBy(dx < 0 ? 1 : -1);
      }
    };

    const onTouchCancel = () => {
      tracking = false;
      isTouchingRef.current = false;
    };

    viewport.addEventListener("touchstart", onTouchStart, { passive: true });
    viewport.addEventListener("touchmove", onTouchMove, { passive: false });
    viewport.addEventListener("touchend", onTouchEnd, { passive: true });
    viewport.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      viewport.removeEventListener("touchstart", onTouchStart);
      viewport.removeEventListener("touchmove", onTouchMove);
      viewport.removeEventListener("touchend", onTouchEnd);
      viewport.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [moveBy]);

  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measureCarousel = () => {
      const firstSlide = track.children[0];
      const secondSlide = track.children[1];
      const nextCycleStart = track.children[projects.length];
      if (!firstSlide || !secondSlide || !nextCycleStart) return;

      const firstLeft = firstSlide.getBoundingClientRect().left;
      const nextStep =
        secondSlide.getBoundingClientRect().left - firstLeft;
      const nextCycleWidth =
        nextCycleStart.getBoundingClientRect().left - firstLeft;
      if (!nextStep || !nextCycleWidth) return;

      slideStepRef.current = nextStep;
      cycleWidthRef.current = nextCycleWidth;
      offsetRef.current =
        nextCycleWidth + (offsetRef.current % nextCycleWidth);
      track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      updateActiveSlides(offsetRef.current);
    };

    measureCarousel();
    const observer = new ResizeObserver(measureCarousel);
    observer.observe(viewportRef.current);
    observer.observe(track.children[0]);
    return () => observer.disconnect();
  }, [copies, updateActiveSlides]);

  useEffect(() => {
    if (
      hasFocus ||
      isHovered ||
      !isInView ||
      prefersReducedMotion ||
      openCaseStudy
    )
      return;

    let frameId;
    const animate = (timestamp) => {
      const previousFrame = lastFrameRef.current;
      const cycleWidth = cycleWidthRef.current;
      const track = trackRef.current;

      if (
        previousFrame !== null &&
        !isTouchingRef.current &&
        timestamp >= manualUntilRef.current &&
        cycleWidth &&
        track
      ) {
        const elapsed = Math.min(timestamp - previousFrame, 50);
        let nextOffset =
          offsetRef.current + (elapsed * carouselSpeed) / 1000;
        if (nextOffset >= cycleWidth * 2) nextOffset -= cycleWidth;
        if (nextOffset < cycleWidth) nextOffset += cycleWidth;
        offsetRef.current = nextOffset;
        track.style.transform = `translate3d(-${nextOffset}px, 0, 0)`;
        updateActiveSlides(nextOffset);
      }

      lastFrameRef.current = timestamp;
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frameId);
      lastFrameRef.current = null;
    };
  }, [
    hasFocus,
    isHovered,
    isInView,
    prefersReducedMotion,
    openCaseStudy,
    updateActiveSlides,
  ]);

  useEffect(
    () => () => window.clearTimeout(manualTransitionRef.current),
    [],
  );

  const activeSlideCount = visibleCount + (hasPartialSlide ? 1 : 0);
  // Before the clones exist there is nothing to scroll, so every card stays
  // reachable — the static HTML exposes all six projects.
  const isLooping = copies > 1;
  const slides = buildSlides(copies);

  const showCaseStudy = useCallback((slug, { updateHash = true } = {}) => {
    const dialog = caseStudyRefs.current.get(slug);
    if (!dialog || dialog.open) return;

    dialog.showModal();
    setOpenCaseStudy(slug);
    openSlugRef.current = slug;
    track(events.caseStudy, {
      project: projects.find((item) => item.slug === slug)?.name ?? slug,
    });
    // Deep link (spec item 12): opening pushes #case-<slug>, so the URL can be
    // shared and the browser's back button closes the dialog.
    if (updateHash && window.location.hash !== `#${caseHash(slug)}`) {
      window.history.pushState(null, "", `#${caseHash(slug)}`);
    }
  }, []);

  const handleCaseStudyClose = useCallback((slug) => {
    if (openSlugRef.current === slug) openSlugRef.current = null;
    setOpenCaseStudy(null);
    if (window.location.hash === `#${caseHash(slug)}`) window.history.back();

    // Closing a dialog restores focus to the card button that opened it, which
    // would keep the carousel paused. Keep that pause for keyboard users (the
    // restored focus is :focus-visible) and release it for pointer users.
    const active = document.activeElement;
    if (active && active !== document.body && !active.matches(":focus-visible")) {
      active.blur();
      setHasFocus(false);
    }
  }, []);

  // Open on load from a deep link, and keep the dialog in step with history.
  useEffect(() => {
    const syncWithHash = () => {
      const slug = window.location.hash.startsWith("#case-")
        ? window.location.hash.slice("#case-".length)
        : null;
      const current = openSlugRef.current;
      if (slug === current) return;
      if (current) caseStudyRefs.current.get(current)?.close();
      if (slug && caseStudyRefs.current.has(slug)) {
        showCaseStudy(slug, { updateHash: false });
      }
    };

    syncWithHash();
    window.addEventListener("popstate", syncWithHash);
    return () => window.removeEventListener("popstate", syncWithHash);
  }, [showCaseStudy]);

  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <SectionHeader
          kicker={portfolio.eyebrow}
          title={portfolio.title}
          intro={portfolio.intro}
        />
        <div
          className="projects-carousel"
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setIsHovered(true);
          }}
          onPointerLeave={() => setIsHovered(false)}
          onPointerDownCapture={() => {
            isPointerInteractionRef.current = true;
          }}
          onPointerUpCapture={() => {
            requestAnimationFrame(() => {
              isPointerInteractionRef.current = false;
            });
          }}
          onPointerCancelCapture={() => {
            isPointerInteractionRef.current = false;
          }}
          onFocusCapture={() => {
            if (!isPointerInteractionRef.current) setHasFocus(true);
          }}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setHasFocus(false);
            }
          }}
        >
          <div
            className="projects-viewport"
            role="region"
            aria-label="Featured projects"
            aria-roledescription="carousel"
            ref={viewportRef}
          >
            <div className="projects-track" ref={trackRef}>
              {slides.map(({ key, project, projectIndex }, index) => {
                const isActive =
                  !isLooping ||
                  (index >= activeStart &&
                    index < activeStart + activeSlideCount);
                return (
                  <div
                    className="project-slide"
                    aria-hidden={!isActive}
                    aria-label={`${projectIndex + 1} of ${projects.length}: ${project.name}`}
                    aria-roledescription="slide"
                    inert={!isActive}
                    key={key}
                    role="group"
                  >
                    <ProjectCard
                      project={project}
                      index={projectIndex}
                      total={projects.length}
                      onOpenCaseStudy={showCaseStudy}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          <div
            className="projects-carousel-arrows"
            role="group"
            aria-label="Project carousel controls"
          >
            <button
              className="carousel-control"
              type="button"
              aria-label="Previous projects"
              disabled={isManualMoving}
              onClick={() => moveBy(-1)}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              className="carousel-control"
              type="button"
              aria-label="Next projects"
              disabled={isManualMoving}
              onClick={() => moveBy(1)}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
        {/* Only approved case studies are published (spec item 12). */}
        {projects
          .filter((project) => project.approved)
          .map((project) => (
            <CaseStudyModal
              key={project.slug}
              project={project}
              registerRef={caseStudyRefs}
              onClose={() => handleCaseStudyClose(project.slug)}
            />
          ))}
      </div>
    </section>
  );
}

export default Portfolio;
