import { site } from "../config/site";
import { projects } from "../data/projects";
import { introVideo } from "../data/copy";

export const pageTitle =
  "Ammad Fareed | Full-Stack Developer for Web, Mobile & AI";

// 152 characters — Google truncates around 155.
export const pageDescription =
  "Top Rated Plus full-stack developer with 8+ years building SaaS, web, mobile and AI products. Rails, Next.js, React Native, Python. Book a free call.";

const personId = `${site.url}/#person`;
const serviceId = `${site.url}/#service`;

const knowsAbout = [
  "Ruby on Rails",
  "Next.js",
  "React",
  "React Native",
  "Node.js",
  "Python",
  "FastAPI",
  "AI/LLM integration",
  "SaaS development",
  "AWS",
  "Docker",
];

/**
 * JSON-LD for the landing page (spec item 15), generated from the same data
 * the UI renders so the markup can never describe something the page does not
 * show. scripts/prerender.mjs injects it into <head> of dist/index.html.
 *
 * NOTE: `uploadDate` on the VideoObject is the date the intro clip was added
 * to the site. Replace it if the recording date should be used instead.
 */
export function buildSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Ammad Fareed",
        jobTitle: "Full-Stack Software Developer",
        url: `${site.url}/`,
        email: `mailto:${site.email}`,
        image: `${site.url}/images/ammad-fareed-portrait.webp`,
        sameAs: [site.linkedinUrl, site.upworkUrl, site.githubUrl],
        knowsAbout,
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId,
        name: "Ammad Fareed — Full-Stack Software Development",
        description: pageDescription,
        url: `${site.url}/`,
        email: `mailto:${site.email}`,
        image: `${site.url}/images/ammad-fareed-portrait.webp`,
        areaServed: "Worldwide",
        sameAs: [site.linkedinUrl, site.upworkUrl, site.githubUrl],
        knowsAbout,
        founder: { "@id": personId },
        provider: { "@id": personId },
      },
      {
        "@type": "VideoObject",
        "@id": `${site.url}/#intro-video`,
        name: introVideo.title,
        description:
          "A short introduction from Ammad Fareed, full-stack software developer.",
        thumbnailUrl: `${site.url}/images/hero-poster.webp`,
        contentUrl: `${site.url}/videos/Ammad_s_intro(720p).mp4`,
        uploadDate: "2026-11-30",
        duration: "PT37S",
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: "Ammad Fareed",
        description: pageDescription,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#projects`,
        name: "Selected projects",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            "@id": `${site.url}/#case-${project.slug}`,
            name: project.name,
            url: project.ctaLink,
            description: project.summary,
            image: `${site.url}${project.image}`,
            creator: { "@id": personId },
            keywords: project.technologies.join(", "),
          },
        })),
      },
    ],
  };
}
