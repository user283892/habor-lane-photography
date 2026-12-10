import Hero from '../components/Hero';
import FeaturedWork from '../components/FeaturedWork';
import ServiceIcons from '../components/ServiceIcons';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section">
        <h2>What we shoot</h2>
        <ServiceIcons />
      </section>
      <FeaturedWork />
      <section className="section cta">
        <h2>Planning something?</h2>
        <p>We take a limited number of bookings each month.</p>
        <a href="/contact" className="btn">Get in touch</a>
      </section>
    </>
  );
}
