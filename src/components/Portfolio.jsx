import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { projects } from "../data/projects";
import SectionHeader from "./SectionHeader";
import ProjectCard from "./ProjectCard";

const carouselSpeed = 42;
const carouselProjects = [...projects, ...projects, ...projects].map((project, index) => ({
  key: `copy-${Math.floor(index / projects.length)}-${project.name}`,
  project,
  projectIndex: index % projects.length,
}));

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
  const [activeStart, setActiveStart] = useState(0);
  const [hasPartialSlide, setHasPartialSlide] = useState(false);
  const [isManualMoving, setIsManualMoving] = useState(false);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 600px)").matches
      ? 1
      : 2,
  );
  const [hasFocus, setHasFocus] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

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

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = (event) =>
      setPrefersReducedMotion(event.matches);
    const mobileQuery = window.matchMedia("(max-width: 600px)");
    const updateVisibleCount = (event) =>
      setVisibleCount(event.matches ? 1 : 2);

    motionQuery.addEventListener("change", updateMotionPreference);
    mobileQuery.addEventListener("change", updateVisibleCount);
    return () => {
      motionQuery.removeEventListener("change", updateMotionPreference);
      mobileQuery.removeEventListener("change", updateVisibleCount);
    };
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

  useLayoutEffect(() => {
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
  }, [updateActiveSlides]);

  useEffect(() => {
    if (hasFocus || !isInView || prefersReducedMotion) return;

    let frameId;
    const animate = (timestamp) => {
      const previousFrame = lastFrameRef.current;
      const cycleWidth = cycleWidthRef.current;
      const track = trackRef.current;

      if (
        previousFrame !== null &&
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
  }, [hasFocus, isInView, prefersReducedMotion, updateActiveSlides]);

  useEffect(
    () => () => window.clearTimeout(manualTransitionRef.current),
    [],
  );

  const activeSlideCount =
    visibleCount + (hasPartialSlide ? 1 : 0);

  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <SectionHeader
          kicker="SELECTED WORK"
          title="Featured Projects"
          intro="Software platforms and development work across SaaS, productivity software, financial technology, automotive technology, and education."
        />
        <div
          className="projects-carousel"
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
              {carouselProjects.map(({ key, project, projectIndex }, index) => {
                const isActive =
                  index >= activeStart &&
                  index < activeStart + activeSlideCount;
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
      </div>
    </section>
  );
}

export default Portfolio;
