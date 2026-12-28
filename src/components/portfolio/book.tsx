import Image from "next/image";
import { ExternalLink } from "@/components/external-link";
import { SectionHeader } from "./section-header";

export function Book() {
  return (
    <section id="books" className="content-section">
      <SectionHeader title="books" />

      <div className="book-feature">
        <div className="book-art-wrap">
          <Image
            src="/images/books/dragons-pearl.jpg"
            alt="The Dragon's Pearl · hand-illustrated children's book artwork"
            width={480}
            height={243}
            sizes="(max-width: 800px) 100vw, 400px"
          />
        </div>
        <div className="book-info">
          <span className="era-tag">AUG 2022 – PRESENT · CHILDREN'S BOOK</span>
          <h3>The Dragon's Pearl</h3>
          <p>
            <em>The Dragon’s Pearl</em> is a children’s book I’ve written and am currently
            illustrating by hand, with publication set for <strong>Spring 2027</strong>.
          </p>
          <div className="proj-tags">Written &amp; Illustrated by Hand · No AI · Spring 2027</div>
          <div style={{ marginTop: 16 }}>
            <ExternalLink
              href="https://www.linkedin.com/in/shelby-schweitzer-43512a213/details/projects/"
              className="ext-link"
            >
              View on LinkedIn ↗
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
