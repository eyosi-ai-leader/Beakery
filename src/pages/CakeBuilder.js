import { useState } from "react";
import { Link } from "react-router-dom";
import Box from "../components/ui/Box";
import PageHero from "../components/ui/PageHero";
import PageSections from "../components/ui/PageSections";
import { useBasket } from "../features/basket/BasketContext";

const SIZES = [
  { label: "8 inch, serves 12", price: 45 },
  { label: "10 inch, serves 24", price: 75 },
  { label: "Two tier, serves 50", price: 140 },
];
const FLAVORS = [
  { label: "Vanilla cardamom", price: 0 },
  { label: "Chocolate", price: 8 },
  { label: "Tiramisu with buna", price: 12 },
];
const FINISHES = [
  { label: "Simple cream", price: 0 },
  { label: "Tibeb pattern border", price: 25 },
  { label: "Fresh flowers", price: 20 },
];

function Select({ label, options, value, onChange }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((o, i) => (
          <option key={o.label} value={i}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

export default function CakeBuilder() {
  const [size, setSize] = useState(0);
  const [flavor, setFlavor] = useState(0);
  const [finish, setFinish] = useState(0);
  const [words, setWords] = useState("");
  const { setMessage } = useBasket();

  const total = SIZES[size].price + FLAVORS[flavor].price + FINISHES[finish].price;
  const summary =
    [SIZES[size].label, FLAVORS[flavor].label, FINISHES[finish].label].join(", ") +
    (words ? `, “${words}”` : "");
  const quote = `Custom cake: ${summary}. Estimate $${total}`;

  return (
    <div className="page">
      <PageHero
        color="lilac"
        mark="ኬክ"
        kicker="Cake builder"
        title="Build your cake"
        text="Pick a size, flavor and finish and see your estimate as you go."
      />

      <div className="bento">
        <form className="box w8" onSubmit={(e) => e.preventDefault()}>
          <Select label="Size" options={SIZES} value={size} onChange={setSize} />
          <Select label="Flavor" options={FLAVORS} value={flavor} onChange={setFlavor} />
          <Select label="Finish" options={FINISHES} value={finish} onChange={setFinish} />
          <label>
            Words on the cake (Amharic, Tigrinya or English)
            <input
              value={words}
              maxLength={40}
              placeholder="መልካም ልደት"
              onChange={(e) => setWords(e.target.value)}
            />
          </label>
        </form>

        <Box color="ink" aria-live="polite" style={{ position: "sticky", top: 90, alignSelf: "start" }}>
          <p>Your estimate</p>
          <p className="big">${total}</p>
          <p>{summary}</p>
          <Link className="mbtn" to="/contact" onClick={() => setMessage(quote)}>
            Send this order
          </Link>
        </Box>
      </div>

      <PageSections id="cakes" />
    </div>
  );
}