import { Mail } from "lucide-react";
import { navigation } from "../data/navigation";
import { site } from "../config/site";
import { footer, cta } from "../data/copy";
import { track, events } from "../lib/analytics";
import SocialLinks from "./SocialLinks";
import SectionLink from "./SectionLink";

const copyrightYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <SectionLink
              className="footer-brand"
              targetId="home"
              aria-label="Ammad Fareed, back to home"
            >
              <img
                className="brand-mark"
                src="/images/brand-mark.webp"
                alt=""
                width="42"
                height="42"
              />
              <span>Ammad Fareed</span>
            </SectionLink>
            <p>{footer.tagline}</p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map(([label, id]) => (
              <SectionLink targetId={id} key={id}>
                {label}
              </SectionLink>
            ))}
          </nav>
          <div className="footer-contact">
            <a href={`mailto:${site.email}`}>
              <Mail size={15} aria-hidden="true" />
              <span>{site.email}</span>
            </a>
            <SocialLinks iconSize={15} />
          </div>
        </div>
        <div className="footer-cta">
          <p>Still thinking it over?</p>
          <a
            className="button button-primary"
            href={site.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(events.bookCall, { location: "footer" })}
          >
            {cta.booking}
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {copyrightYear} Ammad Fareed. All rights reserved.</span>
          <SectionLink targetId="home">Back to top ↑</SectionLink>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
