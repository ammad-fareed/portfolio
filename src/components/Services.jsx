import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/services";
import { services as servicesCopy } from "../data/copy";
import SectionHeader from "./SectionHeader";

function Services() {
  const gridRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    // Reveal once, then stop observing: no repeated animation on scroll.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    }, { threshold: 0.1 });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeader
          kicker={servicesCopy.eyebrow}
          title={servicesCopy.title}
          intro={servicesCopy.intro}
        />
        <div
          className={`services-grid${isVisible ? " is-visible" : ""}`}
          ref={gridRef}
        >
          {services.map(({ title, hook, description, icon: Icon }, index) => (
            <article
              className="service-card"
              key={title}
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <div className="service-card-top">
                <span className="service-icon">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="card-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{title}</h3>
              <p className="service-hook">{hook}</p>
              <p>{description}</p>
              <a
                className="service-arrow"
                href="#contact"
                aria-label={`Discuss ${title}`}
              >
                <ArrowUpRight size={21} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
