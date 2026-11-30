import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/services";
import SectionHeader from "./SectionHeader";

function Services() {
  const gridRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeader
          kicker="WHAT I DO"
          title="Services"
          intro="From the first product decision to the final integration, I build practical software around your business goals."
        />
        <div
          className={`services-grid${isVisible ? " is-visible" : ""}`}
          ref={gridRef}
        >
          {services.map(({ title, description, icon: Icon }, index) => (
            <article
              className="service-card"
              key={title}
              style={{ animationDelay: `${index * 110}ms` }}
            >
              <div className="service-card-top">
                <span className="service-icon">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="card-index">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowUpRight
                className="service-arrow"
                size={21}
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
