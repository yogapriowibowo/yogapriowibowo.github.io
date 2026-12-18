import { useState } from "react";
import { projects } from "../data/projects";
import ImageSlot from "../components/ImageSlot";

export default function Portfolio() {
  const [featured] = useState(() =>
    projects.length > 0
      ? projects[Math.floor(Math.random() * projects.length)]
      : null
  );

  return (
    <>
      {featured && (
        <section id="featured" className="wrap" aria-labelledby="featured-h">
          <div className="featured-head">
            <h2 id="featured-h">Featured Work</h2>
            <span className="featured-pill">Randomizes on refresh</span>
          </div>
          <a className="featured-card" href={`#/portfolio/${featured.slug}`}>
            <ImageSlot img={featured.cover} eager />
            <div className="featured-body">
              <div className="featured-copy">
                <span className="featured-badge">Featured</span>
                <h3>{featured.title}</h3>
                <p className="featured-subtitle">{featured.subtitle}</p>
                {featured.overview[0] && (
                  <p className="featured-summary">{featured.overview[0]}</p>
                )}
              </div>
              <div className="featured-footer">
                <small>
                  {featured.meta.find(m => m.label === "Studio")?.value} ·{" "}
                  {featured.meta.find(m => m.label === "Period")?.value}
                </small>
                <span className="featured-cta">View Project →</span>
              </div>
            </div>
          </a>
        </section>
      )}

      <section id="work" className="wrap" aria-labelledby="work-h">
        <h2 id="work-h" className="section-title">Latest Work</h2>
        <div className="grid">
          {projects.map((p, n) => (
            <a key={p.slug} href={`#/portfolio/${p.slug}`}>
              <ImageSlot img={p.cover} eager={n < 2} />
              <div className="card-body">
                <h3>{p.title}</h3>
                <p>{p.subtitle}</p>
                <small>{p.meta.find(m => m.label === "Studio")?.value} · {p.meta.find(m => m.label === "Period")?.value}</small>
              </div>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
