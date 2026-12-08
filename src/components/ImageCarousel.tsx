import { useRef, useState } from "react";
import type { Img } from "../data/types";
import ImageSlot from "./ImageSlot";

export default function ImageCarousel({ images }: { images: Img[] }) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (images.length === 0) return null;

  if (images.length === 1) {
    const img = images[0];
    return (
      <figure className="shot-single">
        <ImageSlot img={img} />
        {img.guide && <figcaption className="shot-caption">{img.guide}</figcaption>}
      </figure>
    );
  }

  const prev = () => setIndex(i => (i - 1 + images.length) % images.length);
  const next = () => setIndex(i => (i + 1) % images.length);

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const onTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx < 0) next();
      else prev();
    }
  };

  const active = images[index];

  return (
    <figure
      className="carousel"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Project screenshots"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {images.map(im => (
            <div key={im.file} className="carousel-slide">
              <ImageSlot img={im} />
            </div>
          ))}
        </div>
        <button
          type="button"
          className="carousel-btn carousel-prev"
          onClick={prev}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          type="button"
          className="carousel-btn carousel-next"
          onClick={next}
          aria-label="Next image"
        >
          ›
        </button>
      </div>
      <div className="carousel-footer">
        <figcaption className="shot-caption">{active.guide}</figcaption>
        <div className="carousel-controls">
          <div className="carousel-dots" role="tablist" aria-label="Slide pagination">
            {images.map((im, n) => (
              <button
                key={im.file}
                type="button"
                role="tab"
                aria-selected={n === index}
                aria-label={`Go to slide ${n + 1}`}
                className={`carousel-dot${n === index ? " active" : ""}`}
                onClick={() => setIndex(n)}
              />
            ))}
          </div>
          <span className="carousel-counter" aria-live="polite">
            {index + 1} / {images.length}
          </span>
        </div>
      </div>
    </figure>
  );
}
