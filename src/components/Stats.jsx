import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Clock3, FolderKanban } from "lucide-react";

const stats = [
  {
    value: 100,
    suffix: "+",
    label: "Projects Delivered",
    detail: "Across web, mobile, SaaS, and AI",
    Icon: FolderKanban,
  },
  {
    value: 15000,
    suffix: "+",
    label: "Development Hours",
    detail: "Hours completed on Upwork",
    Icon: Clock3,
  },
  {
    value: 8,
    suffix: "+",
    label: "Years of Experience",
    detail: "Delivering innovative digital solutions",
    Icon: BadgeCheck,
  },
];

const finalCounts = stats.map(({ value }) => value);
const zeroCounts = stats.map(() => 0);

export default function Stats() {
  const sectionRef = useRef(null);
  const isVisibleRef = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [counts, setCounts] = useState(() =>
    prefersReducedMotion ? finalCounts : zeroCounts,
  );
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        isVisibleRef.current = false;
        setIsVisible(false);
        setCounts(finalCounts);
      } else {
        setCounts(zeroCounts);
      }
    };

    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === isVisibleRef.current) return;

        isVisibleRef.current = entry.isIntersecting;
        setIsVisible(entry.isIntersecting);
        setCounts(zeroCounts);
      },
      { threshold: 0.25 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isVisible || prefersReducedMotion) return;

    const duration = 1500;
    let startTime;
    let frameId;

    const animate = (timestamp) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;

      setCounts(finalCounts.map((value) => Math.round(value * easedProgress)));

      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isVisible, prefersReducedMotion]);

  return (
    <section
      className={`stats-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="stats-heading"
      ref={sectionRef}
    >
      <div className="container">
        <div className="stats-intro">
          <p className="eyebrow">
            <span className="eyebrow-line" /> TRACK RECORD
          </p>
          <h2 id="stats-heading">Experience, measured.</h2>
        </div>
        <div className="stats-grid">
          {stats.map(({ suffix, label, detail, Icon }, index) => (
            <article className="stats-card" key={label}>
              <span className="stats-icon" aria-hidden="true">
                <Icon size={20} strokeWidth={1.8} />
              </span>
              <p className="stats-value">
                {counts[index].toLocaleString("en-US")}
                {suffix}
              </p>
              <h3>{label}</h3>
              <p className="stats-detail">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
