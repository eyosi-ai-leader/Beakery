import Box from "components/ui/Box";

const COLORS = ["lilac", "mint", "gold", "", "fire"];

export default function Steps({ title, items }) {
  return (
    <>
      <h2>{title}</h2>
      <div className="bento">
        {items.map(([heading, text], i) => (
          <Box as="article" key={heading} color={COLORS[i % 5]}>
            <h3>
              <span className="num">{i + 1}</span>
              {heading}
            </h3>
            <p>{text}</p>
          </Box>
        ))}
      </div>
    </>
  );
}
