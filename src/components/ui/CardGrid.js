import Box from "components/ui/Box";

const COLORS = ["lilac", "mint", "gold", "", "fire"];

export default function CardGrid({ title, items, width = "" }) {
  return (
    <>
      <h2>{title}</h2>
      <div className="bento">
        {items.map(([heading, text], i) => (
          <Box as="article" key={heading} width={width} color={COLORS[i % 5]}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </Box>
        ))}
      </div>
    </>
  );
}
