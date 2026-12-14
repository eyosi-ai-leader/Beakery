import { Link } from "react-router-dom";
import Box from "../components/ui/Box";
import PageSections from "../components/ui/PageSections";
import PageHero from "../components/ui/PageHero";

export default function Events() {
  return (
    <div className="page">
    
<PageHero color="mint" mark="ሠርግ" kicker="Celebrations" title="We bake for your people" text="Weddings, christenings, birthdays and community gatherings." />
      <div className="bento">
        <Box color="lilac">
          <h3>Weddings and Melse</h3>
          <p>Tiered cakes, a large himbasha and dessert tables.</p>
        </Box>
        <Box color="mint">
          <h3>Christenings and birthdays</h3>
          <p>Custom cakes and cupcakes with names in Ge’ez script.</p>
        </Box>
        <Box color="gold">
          <h3>Churches and community</h3>
          <p>Bulk bread and snack trays for gatherings and memorials.</p>
        </Box>
      </div>

      <h2>Booking takes three steps</h2>
      <ol style={{ paddingLeft: 22 }}>
        <li>Send the date and guest count.</li>
        <li>Approve the design and quote.</li>
        <li>Pay the deposit to hold your day.</li>
      </ol>
      <Link className="mbtn" to="/contact">Plan my event</Link>

      <PageSections id="events" />
    </div>
  );
}