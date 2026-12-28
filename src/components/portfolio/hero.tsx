import Image from "next/image";
import { PortraitCanvas } from "./portrait-canvas";
import { SignalCanvas } from "./signal-canvas";

export function Hero() {
  return (
    <section id="intro" className="hero-section">
      <div className="hero-canvas-wrap" aria-hidden="true">
        <SignalCanvas />
      </div>
      <div className="hero-copy">
        <h1 className="hero-heading">
          hi, <span className="gradient-text">shelby</span> here.<span className="cursor">|</span>
        </h1>
        <p className="hero-tagline">I build communities, GTM strategies &amp; useful things:)</p>
        <p className="hero-bio">
          With a background in marketing and technology, I work across creator communities, GTM
          strategy, AI and gaming. I turn ideas into programs, workflows and things people can use.
        </p>
      </div>
      <div
        className="hero-portrait"
        role="img"
        aria-label="Interactive portrait of Shelby in blue and purple particles"
      >
        <PortraitCanvas />
        <noscript>
          <Image
            src="/images/shelby-cutout.png"
            alt="Shelby Schweitzer"
            width={1117}
            height={1408}
            sizes="400px"
          />
        </noscript>
      </div>
    </section>
  );
}
