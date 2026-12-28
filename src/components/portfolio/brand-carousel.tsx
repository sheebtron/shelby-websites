"use client";

import { useState } from "react";
import { ExternalLink } from "@/components/external-link";
import { brandProjects } from "@/data/creative-work";

export function BrandCarousel() {
  const [current, setCurrent] = useState(0);
  const step = (delta: number) =>
    setCurrent((index) => (index + delta + brandProjects.length) % brandProjects.length);

  return (
    <div
      className="sw-carousel creative-carousel"
      aria-roledescription="carousel"
      aria-label="Creative direction and production"
    >
      <div className="sw-inner">
        {brandProjects.map((project, index) => {
          const active = index === current;
          return (
            <article
              key={project.title}
              className={active ? "sw-slide active" : "sw-slide"}
              aria-hidden={!active}
            >
              <img className="sw-media" src={project.image} alt={project.alt} />
              <div className="sw-caption">
                <h3>{project.title}</h3>
                <p className="sw-tech">{project.era}</p>
                <div className="creative-links">
                  {project.links.map((link) => (
                    <ExternalLink key={link.label} href={link.url} tabIndex={active ? 0 : -1}>
                      {link.label}
                    </ExternalLink>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <button
        type="button"
        className="sw-nav sw-prev"
        aria-label="Previous creative project"
        onClick={() => step(-1)}
      >
        ‹
      </button>
      <button
        type="button"
        className="sw-nav sw-next"
        aria-label="Next creative project"
        onClick={() => step(1)}
      >
        ›
      </button>
      <div className="sw-indicators" aria-label="Choose a project">
        {brandProjects.map((project, index) => (
          <button
            key={project.title}
            type="button"
            className={index === current ? "creative-dot active" : "creative-dot"}
            aria-label={`Show ${project.title}`}
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
