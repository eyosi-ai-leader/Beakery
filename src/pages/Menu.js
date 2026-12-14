import { useState } from "react";
import Box from "components/ui/Box";
import PageSections from "components/ui/PageSections";
import menu from "data/menu";
import { useBasket } from "features/basket/BasketContext";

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
      <h1>Today’s table</h1>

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