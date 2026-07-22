export default function Contact() {
  return (
    <section className="page">
      <h1>Visit us</h1>
      <p className="lede">We'd love to see you. Fresh loaves are usually out by 7am.</p>

      <div className="contact-grid">
        <div>
          <h3>Hours</h3>
          <ul className="plain">
            <li>Tue – Fri · 7:00am – 6:00pm</li>
            <li>Saturday · 7:00am – 4:00pm</li>
            <li>Sunday · 8:00am – 2:00pm</li>
            <li>Monday · closed (we rest the starter)</li>
          </ul>
        </div>
        <div>
          <h3>Find us</h3>
          <ul className="plain">
            <li>123 Baker Street</li>
            <li>Your Town, ST 00000</li>
            <li>
              <a href="tel:+15555551234">(555) 555-1234</a>
            </li>
            <li>
              <a href="mailto:hello@bakery.brinovax.com">hello@bakery.brinovax.com</a>
            </li>
          </ul>
        </div>
      </div>

      <p className="note">
        Custom cake or large order? Email us at least 72 hours ahead and we'll take
        care of the rest.
      </p>
    </section>
  );
}
