import Link from "next/link";
export default function PageHero({
  eyebrow = "THE HEALING EXPERIENCE",
  title,
  text,
  imageLabel = "Feature image placeholder",
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        <div className="hero-actions">
          {/* <Link className="button button-dark" href="/schedule">
            Begin your journey <span>↗</span>
          </Link>
          <Link className="text-link" href="/services">
            Explore services
          </Link> */}
        </div>
      </div>
      <div className="page-hero-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-center">✳</div>
        <span className="art-caption">{imageLabel}</span>
      </div>
    </section>
  );
}
