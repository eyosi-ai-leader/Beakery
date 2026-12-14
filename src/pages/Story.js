import Box from "../components/ui/Box";
import PageSections from "../components/ui/PageSections";
import PageHero from "../components/ui/PageHero";

export default function Story() {
  return (
    <div className="page">
      <PageHero
        color="lilac"
        mark="ታሪክ"
        kicker="Our story"
        title="Baked for the ones who miss home"
        text="A holiday table in America that smells like the one we grew up with."
        actions={[
          { label: "See the menu", to: "/menu" },
          { label: "Contact us", to: "/contact", ghost: true },
        ]}
        cards={[
          ["By hand", "We knead, spice and score each himbasha by hand."],
          ["Real cardamom", "Honest ingredients and the patience our mothers taught us."],
          ["Baked in the USA", "For families far from Addis and Asmara."],
        ]}
      />

      <div className="bento">
        <Box width="w8">
          <p>
            Mesob Sweets started with a simple wish: a holiday table in America that smells like
            the one we grew up with. We knead, spice and score each himbasha by hand.
          </p>
        </Box>
        <Box color="fire">
          <h3>Our promise</h3>
          <p>Real cardamom, honest ingredients, and the patience our mothers taught us.</p>
        </Box>
      </div>

      <PageSections id="story" />
    </div>
  );
}