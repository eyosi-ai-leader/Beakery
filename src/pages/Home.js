import { Link } from "react-router-dom";
import Box from "components/ui/Box";
import PageSections from "components/ui/PageSections";
import daysUntilGenna from "utils/daysUntilGenna";

export default function Home() {
  return (
    <div className="page">
      <div className="bento">
        <Box width="w8" color="lilac">
          <h3 lang="am">እንኳን ደህና መጡ</h3>
          <h1>Home tastes like warm dabo.</h1>
          <p>
            A Habesha bakery for families far from Addis and Asmara. Himbasha, difo dabo and
            celebration cakes, baked here in the USA.
          </p>
          <Link className="mbtn" to="/menu">Order for pickup</Link>
          <Link className="mbtn" to="/cakes">Build a cake</Link>
        </Box>

        <Box color="gold">
          <div className="bread" role="img" aria-label="Round himbasha bread with scored pattern" />
        </Box>

        <Box color="ink">
          <p>Days until Genna</p>
          <p className="big">{daysUntilGenna()}</p>
          <p>Reserve your holiday bread early.</p>
          <Link className="mbtn" to="/holidays">Holiday boxes</Link>
        </Box>

        <Box color="mint">
          <h3>Fasting friendly</h3>
          <p>Tsom days are covered with breads and sweets made without eggs or dairy.</p>
          <Link className="mbtn" to="/menu">See options</Link>
        </Box>

        <Box color="fire">
          <h3>Buna time</h3>
          <p>Dabo kolo and small sweets, packed for your coffee ceremony.</p>
          <Link className="mbtn" to="/menu">Shop snacks</Link>
        </Box>
      </div>

      <div className="ticker" aria-hidden="true">
        <span>
          ሕምባሻ · ድፎ ዳቦ · ዳቦ ቆሎ · Baklava · Tiramisu · ሕምባሻ · ድፎ ዳቦ · ዳቦ ቆሎ · Baklava · Tiramisu ·{" "}
        </span>
      </div>

      <PageSections id="home" />
    </div>
  );
}