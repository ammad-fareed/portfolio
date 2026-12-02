import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/**
 * Hash aliases: #projects → #portfolio so external links (e.g. GitHub README)
 * that point to ammadfareed.com/#projects still land on the right section.
 */
const hashAliases = { projects: "portfolio" };

function useHashAliases() {
  useEffect(() => {
    const resolve = () => {
      const raw = window.location.hash.slice(1);
      const target = hashAliases[raw];
      if (!target) return;
      const el = document.getElementById(target);
      if (!el) return;
      window.history.replaceState(null, "", `#${target}`);
      el.scrollIntoView({ behavior: "smooth" });
    };
    resolve();
    window.addEventListener("hashchange", resolve);
    return () => window.removeEventListener("hashchange", resolve);
  }, []);
}

export default function App() {
  useHashAliases();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
