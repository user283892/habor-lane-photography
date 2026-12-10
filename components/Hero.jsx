import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="/images/hero/harbor-lane-hero.png"
        alt="Harbour at dusk with warm lights on the water"
        fill
        priority
        quality={75}
        sizes="100vw"
        className="hero-img"
      />
      <div className="hero-copy">
        <h1>Stories told in light</h1>
        <p>
          Weddings, portraits and brand photography from a small studio by the
          water.
        </p>
        <Link href="/portfolio" className="btn">
          See the work
        </Link>
      </div>
    </section>
  );
}
// for build test
