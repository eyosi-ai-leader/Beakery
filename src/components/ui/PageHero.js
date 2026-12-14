import { Link, useLocation } from "react-router-dom";

// Extra content per page, matched by the page URL.
const EXTRAS = {
  "/menu": {
    actions: [
      { label: "Reserve a holiday box", to: "/holidays" },
      { label: "Delivery info", to: "/delivery", ghost: true },
    ],
    badges: ["Baked every morning", "Fasting friendly options", "Pickup or delivery"],
  },
  "/holidays": {
    actions: [
      { label: "Reserve a box", to: "/contact" },
      { label: "See the menu", to: "/menu", ghost: true },
    ],
    badges: ["Genna, Jan 7", "Timket, Jan 19", "Fasika, May 2", "Enkutatash, Sep 12"],
  },
  "/cakes": {
    actions: [
      { label: "Ask about a cake", to: "/contact" },
      { label: "Celebrations", to: "/events", ghost: true },
    ],
    badges: ["Serves 12 to 50", "Names in Amharic or Tigrinya", "Order 5 days ahead"],
  },
  "/events": {
    actions: [
      { label: "Plan my event", to: "/contact" },
      { label: "Build a cake", to: "/cakes", ghost: true },
    ],
    badges: ["Weddings and Melse", "Christenings", "Birthdays", "Community gatherings"],
  },
  "/story": {
    text: "A holiday table in America that smells like the one we grew up with.",
    actions: [
      { label: "See the menu", to: "/menu" },
      { label: "Contact us", to: "/contact", ghost: true },
    ],
    badges: ["Real cardamom", "Scored by hand", "Baked in the USA"],
  },
  "/delivery": {
    actions: [
      { label: "Start an order", to: "/menu" },
      { label: "Contact us", to: "/contact", ghost: true },
    ],
    badges: ["Free pickup", "Local delivery in DC, MD and VA", "Dry snacks can ship"],
  },
  "/contact": {
    actions: [{ label: "Delivery info", to: "/delivery" }],
    badges: ["Tuesday to Sunday", "8 am to 8 pm", "Silver Spring, MD"],
  },
};

export default function PageHero({ color = "", kicker, title, text, mark, align = "left" }) {
  const { pathname } = useLocation();
  const extra = EXTRAS[pathname.replace(/\/$/, "")] || {};
  const body = text || extra.text;

  return (
    <section className={`hero ${color} hero-${align}`}>
      {mark && (
        <span className="hero-mark" lang="am" aria-hidden="true">
          {mark}
        </span>
      )}
      {kicker && <p className="hero-kicker">{kicker}</p>}
      <h1>{title}</h1>
      {body && <p className="hero-text">{body}</p>}

      {extra.actions && (
        <div className="hero-actions">
          {extra.actions.map((a) => (
            <Link key={a.to} className={`mbtn${a.ghost ? " mbtn-ghost" : ""}`} to={a.to}>
              {a.label}
            </Link>
          ))}
        </div>
      )}

      {extra.badges && (
        <ul className="hero-badges">
          {extra.badges.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      )}
    </section>
  );
}