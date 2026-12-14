import Box from "components/ui/Box";
import PageSections from "components/ui/PageSections";

export default function Story() {
  return (
    <div className="page">
      <h1>Baked for the ones who miss home</h1>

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