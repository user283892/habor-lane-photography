import Image from "next/image";
import Link from "next/link";
import { portfolio } from "../data/portfolio";

export default function FeaturedWork() {
  const featured = portfolio.filter((p) => p.featured);

  return (
    <section className="section">
      <div className="section-head">
        <h2>Featured work</h2>
        <Link href="/portfolio">View full portfolio →</Link>
      </div>
      <div className="featured-grid">
        {featured.map((item) => (
          <div key={item.src} className="featured-item">
            {/* TODO: add sizes once the grid layout is final */}
            <Image
              src={item.src}
              alt={item.alt}
              fill
              quality={90}
              sizes="(max-width:520px) 100vw, (max-width:860px) 50vw, 33vw"
            />
            <span className="tag">{item.category}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
