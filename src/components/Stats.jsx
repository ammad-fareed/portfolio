import { useEffect, useRef, useState } from "react";
import { Award, BadgeCheck, Clock3, FolderKanban } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { stats as statsCopy } from "../data/copy";
import {
  usePrefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "../hooks/useMediaQuery";

const icons = {
  projects: FolderKanban,
  hours: Clock3,
  years: BadgeCheck,
};

const items = statsCopy.items.map((item) => ({
  ...item,
  Icon: icons[item.key] ?? BadgeCheck,
}));
const finalCounts = items.map(({ value }) => value);
const zeroCounts = items.map(() => 0);

export default function Stats() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  // Rendered (and prerendered) with the final numbers so crawlers and
  // no-JavaScript visitors read real figures; the count-up resets to zero in a
  // layout effect, before the browser paints, so nothing flickers.
  const [counts, setCounts] = useState(finalCounts);
  const [isVisible, setIsVisible] = useState(false);
  const hasAnimatedRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion || hasAnimatedRef.current) return;
    setCounts(zeroCounts);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion || hasAnimatedRef.current) return;

    const duration = 1500;
    let startTime;
    let frameId;

    const animate = (timestamp) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;

      setCounts(finalCounts.map((value) => Math.round(value * easedProgress)));

      if (progress < 1) frameId = requestAnimationFrame(animate);
      else hasAnimatedRef.current = true;
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, prefersReducedMotion]);

  // With reduced motion the final figures are shown outright, never counted up.
  const shownCounts = prefersReducedMotion ? finalCounts : counts;

  return (
    <section
      className={`stats-section${isVisible || prefersReducedMotion ? " is-visible" : ""}`}
      aria-labelledby="stats-heading"
      ref={sectionRef}
    >
      <div className="container">
        <div className="stats-intro">
          <p className="eyebrow">
            <span className="eyebrow-line" /> {statsCopy.eyebrow}
          </p>
          <h2 id="stats-heading">{statsCopy.title}</h2>
        </div>
        <div className="stats-grid">
          {items.map(({ suffix, label, detail, Icon }, index) => (
            <article className="stats-card" key={label}>
              <span className="stats-icon" aria-hidden="true">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <p className="stats-value">
                {shownCounts[index].toLocaleString("en-US")}
                {suffix}
              </p>
              <h3>{label}</h3>
              <p className="stats-detail">{detail}</p>
            </article>
          ))}
          <a
            className="stats-card stats-badge"
            href={statsCopy.badge.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="stats-icon" aria-hidden="true">
              <Award size={20} strokeWidth={1.8} />
            </span>
            <p className="stats-badge-title">{statsCopy.badge.title}</p>
            <p className="stats-detail">{statsCopy.badge.detail}</p>
            <span className="stats-badge-link">
              {statsCopy.badge.linkLabel}
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
