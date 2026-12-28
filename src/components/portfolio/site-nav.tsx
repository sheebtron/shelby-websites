import Link from "next/link";
import { ExternalLink } from "@/components/external-link";

export function SiteNav() {
  return (
    <header className="site-nav">
      <div className="nav-inner">
        <div className="nav-left">
          <a href="#intro" className="nav-brand">
            Shelby Schweitzer
          </a>
          <nav className="nav-links" aria-label="Primary">
            <Link href="/media-kit">Media Kit</Link>
          </nav>
        </div>

        <div className="nav-icons">
          <ExternalLink
            href="https://github.com/sheebtron"
            aria-label="GitHub"
            title="GitHub (@sheebtron)"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </ExternalLink>
          <ExternalLink
            href="https://www.linkedin.com/in/shelby-s-43512a213/"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </ExternalLink>
          <ExternalLink
            href="https://medium.com/@ShelbySchweitzer"
            aria-label="Medium"
            title="Medium (@ShelbySchweitzer)"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.37 7.36a.74.74 0 0 0-.24-.62L2.36 4.61V4.3h5.5l4.25 9.33 3.74-9.33H21.1v.31l-1.51 1.45a.44.44 0 0 0-.17.42v10.67a.44.44 0 0 0 .17.42l1.48 1.45v.31h-7.44v-.31l1.53-1.48c.15-.15.15-.2.15-.42V8.48l-4.26 10.82h-.58L5.32 8.48v7.25a1 1 0 0 0 .27.82l1.99 2.41v.31H2v-.31l1.99-2.41a.97.97 0 0 0 .26-.82V7.36Z" />
            </svg>
          </ExternalLink>
          <ExternalLink
            href="https://linktr.ee/sheebaverse"
            aria-label="Social Channels"
            title="All Channels (@sheebaverse)"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </ExternalLink>
        </div>
      </div>
    </header>
  );
}
