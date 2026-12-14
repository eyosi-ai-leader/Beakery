import { Link } from "react-router-dom";
import { useBasket } from "./BasketContext";

export default function BasketButton() {
  const { items, total } = useBasket();
  return (
    <Link className="mbtn" id="bag" to="/contact">
      Basket ({items.length}){items.length > 0 && ` $${total}`}
    </Link>
  );
}
