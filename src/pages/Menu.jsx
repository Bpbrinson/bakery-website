const SECTIONS = [
  {
    name: "Breads",
    items: [
      ["Country sourdough", "$7", "24-hour ferment, crackly crust"],
      ["Seeded multigrain", "$8", "sunflower, flax, and oats"],
      ["Soft milk loaf", "$6", "pillowy, lightly sweet"],
    ],
  },
  {
    name: "Pastries",
    items: [
      ["Butter croissant", "$4", "laminated over three days"],
      ["Pain au chocolat", "$4.50", "two batons of dark chocolate"],
      ["Almond danish", "$5", "frangipane and toasted almonds"],
    ],
  },
  {
    name: "Cakes & sweets",
    items: [
      ["Vanilla bean cupcake", "$3.50", "Madagascar vanilla"],
      ["Lemon olive-oil cake", "$5", "bright and moist"],
      ["Custom celebration cake", "from $45", "made to order — ask us"],
    ],
  },
];

export default function Menu() {
  return (
    <section className="page">
      <h1>Menu</h1>
      <p className="lede">Baked fresh daily. Availability varies — get here early for the croissants.</p>
      {SECTIONS.map((section) => (
        <div className="menu-section" key={section.name}>
          <h2>{section.name}</h2>
          <ul className="menu-list">
            {section.items.map(([name, price, note]) => (
              <li key={name}>
                <div className="menu-row">
                  <span className="menu-name">{name}</span>
                  <span className="menu-price">{price}</span>
                </div>
                <span className="menu-note">{note}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
