import Image from "next/image";

export const metadata = {
  title: "About · Harbor Lane Photography",
};

export default function AboutPage() {
  return (
    <section className="section about">
      <h1>About the studio</h1>

      <div className="about-grid">
        <Image
          src="/images/about/studio-space.png"
          alt="The Harbor Lane studio with lights set up"
          width={1449}
          height={2576}
          quality={75}
          className="about-img"
        />
        <div>
          <p>
            Harbor Lane is a small photography studio working on weddings,
            portraits, products and events. We keep the team small so the person
            you meet is the person behind the camera.
          </p>
          <p>
            Every gallery is hand-edited. Clients get a private online gallery
            within three weeks of the shoot.
          </p>
        </div>
      </div>

      <h2>Behind the scenes</h2>
      <Image
        src="/images/about/behind-the-scenes.gif"
        alt="Animated camera shutter"
        width={640}
        height={400}
        className="bts-gif"
      />
    </section>
  );
}
