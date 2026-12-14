import { Link } from "react-router-dom";
import Box from "components/ui/Box";
import PageSections from "components/ui/PageSections";

const HOLIDAYS = [
  ["fire", "Genna, January 7", "Difo dabo and himbasha family box.", "$65"],
  ["lilac", "Timket, January 19", "Sweet bread and dabo kolo for guests.", "$48"],
  ["mint", "Fasika, May 2, 2027", "Break the fast with cake and fresh dabo.", "$80"],
  ["gold", "Enkutatash, September 12, 2027", "New year cake with adey abeba yellow flowers.", "$55"],
];

export default function Holidays() {
  return (
    <div className="page">
      <h1>Every holiday has its bread</h1>

      <div className="bento">
        {HOLIDAYS.map(([color, title, text, price]) => (
          <Box key={title} width="w6" color={color}>
            <h3>{title}</h3>
            <p>{text}</p>
            <p className="price">{price}</p>
          </Box>
        ))}
      </div>

      <Link className="mbtn" to="/contact">Reserve a box</Link>

      <PageSections id="holidays" />
    </div>
  );
}