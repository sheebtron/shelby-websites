import Image from "next/image";
import { ExternalLink } from "@/components/external-link";
import { projects, type Project } from "@/data/projects";
import { LoopingVideo } from "./looping-video";
import { SectionHeader } from "./section-header";
import { SoftwareCarousel } from "./software-carousel";

function mediaClass(art: Project["art"]) {
  const modifier = {
    image: art.type === "image" && art.light ? "showcase-media-light" : "",
    video: "",
    library: "showcase-library",
    crowdplay: "showcase-abstract showcase-crowd",
    ai: "showcase-abstract showcase-ai",
  }[art.type];
  return `showcase-media ${modifier}`.trim();
}

function Art({ art }: { art: Project["art"] }) {
  switch (art.type) {
    case "image":
      return art.src.startsWith("/") ? (
        <Image
          src={art.src}
          alt={art.alt}
          width={800}
          height={562}
          sizes="(max-width: 700px) 100vw, 400px"
        />
      ) : (
        <img src={art.src} alt={art.alt} loading="lazy" />
      );
    case "video":
      return (
        <LoopingVideo
          src="/video/tank-deck-swim.mp4"
          poster="/video/tank-deck-swim-poster.jpg"
          preload="metadata"
          aria-label="Tank Deck aquarium animation"
        />
      );
    case "library":
      return (
        <div className="library-art" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      );
    case "crowdplay":
      return (
        <div aria-hidden="true" className="abstract-title">
          CROWD<span>PLAY</span>
        </div>
      );
    case "ai":
      return (
        <div aria-hidden="true" className="abstract-title">
          IDEAS <span>→</span> BUILT
        </div>
      );
  }
}

function ProjectCard({ project }: { project: Project }) {
  const { art, badge, link } = project;
  const media = (
    <>
      <Art art={art} />
      <span>{badge}</span>
    </>
  );

  return (
    <article className="showcase-card">
      {link ? (
        <ExternalLink className={mediaClass(art)} href={link.url}>
          {media}
        </ExternalLink>
      ) : (
        <div className={mediaClass(art)}>{media}</div>
      )}
      <div className="showcase-body">
        <div className="showcase-title">
          <h3>{project.title}</h3>
          {link ? (
            <ExternalLink href={link.url} aria-label={link.label}>
              ↗
            </ExternalLink>
          ) : (
            <span className="showcase-status">{project.status}</span>
          )}
        </div>
        <p>{project.description}</p>
        <div className="proj-tags">{project.tags}</div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="content-section project-showcase">
      <span id="software" className="anchor-target" aria-hidden="true" />
      <SectionHeader title="projects, software & games" />
      <p className="project-intro">
        A collection of studios, games, tools and ideas I&apos;ve brought to life.
      </p>
      <SoftwareCarousel />
      <div className="showcase-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
