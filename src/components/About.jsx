import { useEffect, useRef, useState } from "react";
import { Layers3 } from "lucide-react";
import { about } from "../data/copy";

const skillGroups = [
  ["Backend", "Ruby on Rails", "Node.js", "Python", "FastAPI", "REST APIs"],
  ["Frontend", "React", "Vue.js", "Next.js", "TypeScript", "JavaScript"],
  ["Mobile", "React Native", "Expo"],
  ["Databases", "PostgreSQL", "MongoDB", "Redis", "Firebase", "Supabase"],
  ["Cloud & DevOps", "Docker", "AWS"],
  [
    "APIs & Integrations",
    "Stripe",
    "Clerk",
    "HubSpot",
    "SignNow",
    "Calendly",
    "Zoom API",
    "Ship.Cars API",
  ],
  ["AI", "AI/LLM integrations"],
];

function About() {
  const skillsPanelRef = useRef(null);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const panel = skillsPanelRef.current;
    if (!panel) return;

    // Reveal once; no repeat animation on every scroll past.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSkillsVisible(true);
      observer.disconnect();
    }, { threshold: 0.2 });
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> {about.eyebrow}
          </p>
          <h2>{about.title}</h2>
          <div className="about-biography">
            {about.biography.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
          <ul className="about-chips">
            {about.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>
        <div
          className={`skills-panel${skillsVisible ? " is-visible" : ""}`}
          ref={skillsPanelRef}
        >
          <div className="skills-panel-head">
            <div>
              <h2>{about.toolkitTitle}</h2>
              <p>{about.toolkitIntro}</p>
            </div>
            <Layers3 size={20} aria-hidden="true" />
          </div>
          {skillGroups.map(([group, ...skills], groupIndex) => (
            <div
              className="skill-row"
              key={group}
              style={{ animationDelay: `${groupIndex * 90}ms` }}
            >
              <h3>{group}</h3>
              <div>
                {skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    style={{
                      animationDelay: `${groupIndex * 80 + skillIndex * 45}ms`,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
