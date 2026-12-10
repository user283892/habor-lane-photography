export const metadata = {
  title: 'Contact · Harbor Lane Photography',
};

export default function ContactPage() {
  return (
    <section className="section contact">
      <h1>Contact</h1>
      <p>Tell us about your plans and we will reply within two working days.</p>
      <ul className="contact-list">
        <li>
          Email: <a href="mailto:hello@harborlane.example">hello@harborlane.example</a>
        </li>
        <li>Studio visits by appointment only.</li>
      </ul>
    </section>
  );
}
