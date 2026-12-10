import ServiceIcons from '../../components/ServiceIcons';

export const metadata = {
  title: 'Services · Harbor Lane Photography',
};

export default function ServicesPage() {
  return (
    <section className="section">
      <h1>Services</h1>
      <p className="muted">Every booking includes planning, the shoot, editing and an online gallery.</p>
      <ServiceIcons large />
      <div className="process">
        <h2>How it works</h2>
        <ol>
          <li>Tell us about your date, location and what you need.</li>
          <li>We agree a plan and shot list together.</li>
          <li>We shoot, edit and deliver your private gallery.</li>
        </ol>
      </div>
    </section>
  );
}
