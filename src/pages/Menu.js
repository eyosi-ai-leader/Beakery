import { useState } from "react";
import Box from "../components/ui/Box";
import PageSections from "../components/ui/PageSections";
import menu from "data/menu";
import { useBasket } from "features/basket/BasketContext";
import PageHero from "../components/ui/PageHero";

const FILTERS = [
  ["all", "All"],
  ["bread", "Bread"],
  ["sweet", "Sweets"],
  ["tsom", "Fasting"],
];

export default function Menu() {
  const [filter, setFilter] = useState("all");
  const { addItem } = useBasket();

  const visible = menu.filter((item) => filter === "all" || item.cats.includes(filter));

  return (
    <div className="page"> 
<PageHero color="gold" mark="ዳቦ" kicker="Fresh today" title="Today’s table" text="Breads, sweets and fasting friendly bakes, made every morning." />
      <div className="chips">
        {FILTERS.map(([value, label]) => (
          <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
            {label}
          </button>
        ))}
      </div>

      <div className="bento">
        {visible.map((item) => (
          <Box as="article" key={item.name} color={item.color}>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <p className="price">${item.price}</p>
            <button className="mbtn" onClick={() => addItem(item)}>Add to basket</button>
          </Box>
        ))}
      </div>

      <PageSections id="menu" />
    </div>
  );
}