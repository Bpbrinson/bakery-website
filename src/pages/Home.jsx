import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <h1>Fresh-baked, every single morning</h1>
          <p>
            Artisan sourdough, buttery croissants, and celebration cakes — made by
            hand in small batches with real ingredients and a lot of patience.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/menu">See the menu</Link>
            <Link className="btn ghost" to="/contact">Visit us</Link>
          </div>
        </div>
      </section>

      <section className="features">
        <article>
          <h3>🌾 Baked daily</h3>
          <p>Everything comes out of the oven the morning you buy it — never frozen, never yesterday's.</p>
        </article>
        <article>
          <h3>🧈 Real ingredients</h3>
          <p>European butter, stone-milled flour, and a wild sourdough starter we've kept alive for years.</p>
        </article>
        <article>
          <h3>🎂 Made to order</h3>
          <p>Custom cakes and large orders for birthdays, weddings, and everything in between.</p>
        </article>
      </section>
    </>
  );
}
