import { Link } from "react-router-dom";
import Box from "components/ui/Box";

export default function CtaBox({ isContact = false }) {
  return (
    <Box color="ink" className="cta">
      <h2 style={{ margin: "0 0 8px" }}>Save your spot at the table</h2>
      <p>Tell us your date and we’ll bake for it.</p>
      <Link className="mbtn" to={isContact ? "/menu" : "/contact"}>
        {isContact ? "Browse the menu" : "Start an order"}
      </Link>
    </Box>
  );
}
