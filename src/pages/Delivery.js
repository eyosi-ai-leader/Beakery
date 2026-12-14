import PageSections from "components/ui/PageSections";

export default function Delivery() {
  return (
    <div className="page">
      <h1>Pickup and delivery</h1>
      <details open><summary>Where can I get my order?</summary><p>Pick up at our shop, or get local delivery across DC, Maryland and Virginia.</p></details>
      <details><summary>Do you ship to other states?</summary><p>Dabo kolo and sturdy breads can ship. Cream cakes stay local.</p></details>
      <details><summary>How early should I order?</summary><p>2 days for bread, 5 days for custom cakes, 2 weeks for weddings and holidays.</p></details>
      <details><summary>Allergies?</summary><p>Our kitchen handles wheat, eggs, dairy, sesame and nuts, including in fasting items.</p></details>
      <PageSections id="shipping" />
    </div>
  );
}
