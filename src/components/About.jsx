import { useEffect, useRef, useState } from "react";
import { Layers3 } from "lucide-react";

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

    const observer = new IntersectionObserver(
      ([entry]) => setSkillsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" /> THE PERSON BEHIND THE WORK
          </p>
          <h2>About Me</h2>
          <div className="about-biography">
            <p>
              I'm Ammad Fareed, a software developer with 8+ years of experience
              building web applications, mobile products, SaaS platforms, and
              AI-powered solutions. I work across the full development
              lifecycle, from architecture and MVP development to third-party
              integrations, production deployments, and ongoing improvements.
            </p>
            <p>
              My focus is on building reliable, maintainable software that
              solves real business problems. I work with technologies including
              Ruby on Rails, React, Next.js, TypeScript, React Native, Node.js,
              Python, FastAPI, PostgreSQL, Redis, Docker, AWS, and modern AI/LLM
              tools.
            </p>
            <p>
              I value clear communication, practical engineering decisions,
              dependable delivery, and keeping clients informed throughout the
              project.
            </p>
          </div>
        </div>
        <div
          className={`skills-panel${skillsVisible ? " is-visible" : ""}`}
          ref={skillsPanelRef}
        >
          <div className="skills-panel-head">
            <span>TECHNICAL TOOLKIT</span>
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
