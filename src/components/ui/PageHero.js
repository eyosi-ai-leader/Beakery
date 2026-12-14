export default function PageHero({ color = "", kicker, title, text, mark, align = "left" }) {
  return (
    <section className={`hero ${color} hero-${align}`}>
      {mark && (
        <span className="hero-mark" lang="am" aria-hidden="true">
          {mark}
        </span>
      )}
      {kicker && <p className="hero-kicker">{kicker}</p>}
      <h1>{title}</h1>
      {text && <p className="hero-text">{text}</p>}
    </section>
  );
}