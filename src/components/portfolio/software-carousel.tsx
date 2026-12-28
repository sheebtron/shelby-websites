"use client";

import { useState, type ReactNode } from "react";
import { ExternalLink } from "@/components/external-link";
import { STARSHIP_ART, STARSHIP_URL } from "@/data/projects";
import { LoopingVideo } from "./looping-video";

function OpenIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function Chevron({ d }: { d: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

type Slide = {
  name: string;
  title: string;
  description: string;
  tech: string;
  link: { url: string; label: string; title: string; icon: ReactNode };
  image?: { src: string; alt: string };
};

const slides: Slide[] = [
  {
    name: "Tank Deck",
    title: "tank deck",
    description:
      "An animated multi-key aquarium for Elgato Stream Deck with 50+ freshwater, reef and deep-sea creatures, feeding physics, tank cleaning and 4 saved tanks.",
    tech: "NODE.JS · STREAM DECK SDK · SPRITE ANIMATION",
    link: {
      url: "https://github.com/sheebtron",
      label: "Tank Deck on GitHub",
      title: "GitHub",
      icon: <GitHubIcon />,
    },
  },
  {
    name: "Starship Bloopers",
    title: "starship bloopers",
    description:
      "A physics-driven multiplayer chaos game by Big Dumb Games, with a CrowdPlay live viewer API for interactive streaming in development.",
    tech: "C# (UNITY) · CROWDPLAY API IN DEVELOPMENT · STEAM",
    link: {
      url: STARSHIP_URL,
      label: "Starship Bloopers on Steam",
      title: "Open on Steam",
      icon: <OpenIcon />,
    },
    image: { src: STARSHIP_ART, alt: "Starship Bloopers · Big Dumb Games" },
  },
  {
    name: "Service Connected",
    title: "service connected",
    description:
      "A full-stack veteran benefits web app that helps veterans identify benefits and navigate VA claims.",
    tech: "TYPESCRIPT · WEB APP · CLAUDE CODE · CURSOR",
    link: {
      url: "https://www.serviceconnected.app/",
      label: "Open Service Connected",
      title: "Open live app",
      icon: <OpenIcon />,
    },
    image: {
      src: "https://www.serviceconnected.app/opengraph-image?dc344337f17e0084",
      alt: "Service Connected Web App",
    },
  },
];

export function SoftwareCarousel() {
  const [current, setCurrent] = useState(0);
  const step = (delta: number) =>
    setCurrent((index) => (index + delta + slides.length) % slides.length);

  return (
    <div
      className="sw-carousel"
      aria-roledescription="carousel"
      aria-label="Featured software and games"
    >
      <div className="sw-inner">
        {slides.map((slide, index) => (
          <div key={slide.name} className={index === current ? "sw-slide active" : "sw-slide"}>
            {slide.image ? (
              <img
                className="sw-media"
                src={slide.image.src}
                alt={slide.image.alt}
                loading="lazy"
              />
            ) : (
              <LoopingVideo
                className="sw-media"
                src="/video/tank-deck-swim.mp4"
                poster="/video/tank-deck-swim-poster.jpg"
                preload="auto"
                playing={index === current}
                aria-label="Tank Deck · animated aquarium swimming across Stream Deck keys"
              />
            )}
            <div className="sw-caption">
              <h3>{slide.title}</h3>
              <p>{slide.description}</p>
              <p className="sw-tech">{slide.tech}</p>
              <span className="sw-links">
                <ExternalLink
                  href={slide.link.url}
                  aria-label={slide.link.label}
                  title={slide.link.title}
                >
                  {slide.link.icon}
                </ExternalLink>
              </span>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="sw-nav sw-prev"
        aria-label="Previous project"
        onClick={() => step(-1)}
      >
        <Chevron d="m15 18-6-6 6-6" />
      </button>
      <button
        type="button"
        className="sw-nav sw-next"
        aria-label="Next project"
        onClick={() => step(1)}
      >
        <Chevron d="m9 18 6-6-6-6" />
      </button>
      <div className="sw-indicators" role="group" aria-label="Choose featured project">
        {slides.map((slide, index) => (
          <button
            key={slide.name}
            type="button"
            className={index === current ? "active" : undefined}
            aria-label={slide.name}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
