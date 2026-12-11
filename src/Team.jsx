import React from "react";
import "./team.css";

const people = [
  {
    "name": "Leszek Wyrzykowski",
    "role": "Materials Operations Lead",
    "bio": "Maps the handoff from a material lot through inspection, grading, and the next commercial review.",
    "image": "/team-portraits/leszek-wyrzykowski.jpg"
  },
  {
    "name": "Klaudia Łuczak",
    "role": "Evidence Systems Lead",
    "bio": "Defines how weights, source records, and quality exceptions stay linked to a bale as evidence changes.",
    "image": "/team-portraits/klaudia-uczak.jpg"
  },
  {
    "name": "Ifeoma Marciniak",
    "role": "Product Designer",
    "bio": "Designs review screens that keep evidence gaps and the next accountable decision visible.",
    "image": "/team-portraits/ifeoma-marciniak.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-baleproof" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Warsaw, Poland</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the BaleProof team</Heading>
          <p>The perspectives behind BaleProof’s work on material traceability and review.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
