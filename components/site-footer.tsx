import { sitePath } from "../lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <a className="wordmark" href={sitePath("/")}>CINEGLAM MEDIA</a>
        <p>One connected team for brand, creative and growth.</p>
      </div>
      <nav className="site-footer__links" aria-label="Footer navigation">
        <a href={sitePath("/work")}>Work</a>
        <a href={sitePath("/services")}>Services</a>
        <a href={sitePath("/process")}>Our process</a>
        <a href={sitePath("/contact")}>Start a project ↗</a>
      </nav>
      <div className="site-footer__contact">
        <a href="mailto:ajinkyamoghe2@gmail.com">ajinkyamoghe2@gmail.com</a>
        <span className="site-footer__copyright">© 2026 CineGlam Media</span>
      </div>
    </footer>
  );
}
