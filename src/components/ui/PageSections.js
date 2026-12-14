import { Link } from "react-router-dom";
import Box from "./Box";

const COLORS = ["lilac", "mint", "gold", "", "fire"];

const MORE = {
  home: [
    ["cards", "Loved this week", [["Himbasha", "Soft, sweet and scored by hand."], ["Buna tiramisu", "Coffee lovers start here."], ["Dabo kolo", "The jar that empties first."]]],
    ["steps", "From our oven to your table", [["Choose", "Pick breads, sweets or a cake."], ["We bake", "Fresh for your pickup day."], ["Share", "Cut, pour the buna and enjoy."]]],
    ["cards", "What neighbors might say", [["“Smells like my mom’s kitchen.”", "Sample review"], ["“Our Melse cake was the talk of the night.”", "Sample review"], ["“My kids finally love himbasha.”", "Sample review"]]],
  ],
  menu: [
    ["table", "Party trays", [["Dabo kolo tray, 20 guests", "$45"], ["Baklava tray, 36 pieces", "$65"], ["Mixed sweets, 30 guests", "$90"]]],
    ["cards", "Keep it fresh", [["Bread", "Wrap in cloth and enjoy within 2 days."], ["Freezing", "Slice first, then freeze up to a month."], ["Cream sweets", "Refrigerate and eat within 2 days."]]],
    ["faq", "Menu questions", [["Are fasting items fully vegan?", "They have no eggs or dairy. The kitchen is shared."], ["Can I order less sweet?", "Yes, add a note to your order."]]],
  ],
  holidays: [
    ["table", "Order deadlines", [["Genna", "December 24, 2026"], ["Timket", "January 5, 2027"], ["Fasika", "April 18, 2027"], ["Enkutatash", "August 29, 2027"]]],
    ["cards", "Inside the Genna box", [["Difo dabo", "One large spiced loaf."], ["Himbasha", "One round for sharing."], ["Dabo kolo", "A bag for the coffee table."]]],
    ["cards", "Send a taste of home", [["Gift a box", "Order for family nearby and add a note in Amharic, Tigrinya or English."], ["Office and school", "Small trays to share your holiday with friends."]], "w6"],
  ],
  cakes: [
    ["cards", "Popular ideas", [["Tibeb wedding", "White tiers with a woven color border."], ["Adey abeba", "Yellow flowers for the new year."], ["Jebena birthday", "A coffee pot topper for buna lovers."]]],
    ["table", "Serving guide", [["8 inch", "12 guests"], ["10 inch", "24 guests"], ["Two tier", "50 guests"]]],
    ["steps", "How your cake is made", [["Sketch", "We confirm the design with you."], ["Bake", "Layers are baked the day before."], ["Decorate", "Finished on your pickup day."]]],
  ],
  events: [
    ["table", "Starting packages", [["Birthday: cake and 24 cupcakes", "from $110"], ["Christening: cake, himbasha and sweets", "from $190"], ["Melse or wedding: dessert table for 100", "from $650"]]],
    ["cards", "What we can bring", [["Dessert table", "Stands, labels and setup."], ["Buna corner", "Snacks to go with your ceremony."], ["Late night bites", "Small sweets for the dancers."]]],
    ["faq", "Event questions", [["Do you offer tastings?", "Yes, by appointment for weddings."], ["Is setup included?", "For dessert tables within our delivery area."]]],
  ],
  story: [
    ["steps", "How we grew", [["A home recipe", "Holiday bread for family."], ["Friends asked", "Weekend orders started coming in."], ["A neighborhood table", "Now we bake for the whole community."]]],
    ["cards", "What we care about", [["Heritage", "Recipes passed from one generation to the next."], ["Community", "We support church and cultural gatherings."], ["Children", "Kids are welcome to learn how bread is scored."]]],
    ["cards", "In our pantry", [["Cardamom", "Warm and floral."], ["Black cumin", "For a savory note in dabo."], ["Ethiopian coffee", "Brewed strong for our tiramisu."]]],
  ],
  shipping: [
    ["table", "Delivery fees", [["Pickup", "Free"], ["Within 10 miles", "$8"], ["10 to 25 miles", "$18"], ["Shipping dry snacks", "from $12"]]],
    ["steps", "After you order", [["Confirm", "We text you the total and time."], ["Pack", "Bread is wrapped while fresh."], ["Arrive", "Pick up or meet our driver."]]],
    ["cards", "Good to know", [["Changes", "Tell us at least 48 hours ahead."], ["Missed pickup", "Call us and we will hold what we can."]], "w6"],
  ],
  contact: [
    ["cards", "Choose the fastest way", [["Call", "Best for same day bread."], ["Email", "Best for cakes and events."], ["Visit", "Best for tasting before you order."]]],
    ["table", "Opening hours", [["Monday", "Closed"], ["Tuesday to Friday", "8 am to 8 pm"], ["Saturday and Sunday", "8 am to 8 pm"], ["Holiday eves", "7 am to 9 pm"]]],
    ["faq", "Before you write", [["What should I include?", "Date, guest count, flavor and any allergies."], ["Do you take deposits?", "Yes, for custom cakes and events."]]],
  ],
};

function Block({ type, title, items, width }) {
  if (type === "table") {
    return (
      <>
        <h2>{title}</h2>
        <table>
          <tbody>
            {items.map(([a, b]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }

  if (type === "faq") {
    return (
      <>
        <h2>{title}</h2>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </>
    );
  }

  return (
    <>
      <h2>{title}</h2>
      <div className="bento">
        {items.map(([heading, text], i) => (
          <Box key={heading} width={width} color={COLORS[i % 5]}>
            <h3>
              {type === "steps" && <span className="num">{i + 1}</span>}
              {heading}
            </h3>
            <p>{text}</p>
          </Box>
        ))}
      </div>
    </>
  );
}

export default function PageSections({ id }) {
  const blocks = MORE[id];
  if (!blocks) return null;
  const isContact = id === "contact";

  return (
    <div className="sec">
      {blocks.map(([type, title, items, width]) => (
        <Block key={title} type={type} title={title} items={items} width={width} />
      ))}
      <div className="cta">
        <Box color="ink">
          <h2 style={{ margin: "0 0 8px" }}>Save your spot at the table</h2>
          <p>Tell us your date and we’ll bake for it.</p>
          <Link className="mbtn" to={isContact ? "/menu" : "/contact"}>
            {isContact ? "Browse the menu" : "Start an order"}
          </Link>
        </Box>
      </div>
    </div>
  );
}