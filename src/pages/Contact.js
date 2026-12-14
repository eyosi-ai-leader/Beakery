import { useState } from "react";
import Box from "components/ui/Box";
import PageHero from "../components/ui/PageHero";
import PageSections from "../components/ui/PageSections";
import { useBasket } from "features/basket/BasketContext";

export default function Contact() {
  const { message, setMessage } = useBasket();
  const [form, setForm] = useState({ name: "", phone: "", date: "" });
  const [status, setStatus] = useState("");

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\n\n${message}`;
    window.location.href = `mailto:orders@example.com?subject=${encodeURIComponent(
      "Bakery order"
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Press send in your email app to finish your order.");
  };

  return (
    <div className="page">
      <PageHero
        color="fire"
        align="center"
        mark="ሰላም"
        kicker="Contact"
        title="Selam, let’s talk"
        text="Tell us what you need and we will write back to confirm."
      />

      <div className="bento">
        <form className="box w8" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={update} required />
          </label>
          <label>
            Phone
            <input name="phone" type="tel" value={form.phone} onChange={update} required />
          </label>
          <label>
            Date needed
            <input name="date" type="date" value={form.date} onChange={update} />
          </label>
          <label>
            Your order
            <textarea rows="6" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <button className="mbtn">Write my email</button>
          <p role="status">{status}</p>
        </form>

        <Box color="lilac">
          <h3>Visit</h3>
          <p>
            Your street address
            <br />
            Silver Spring, MD
          </p>
          <p style={{ marginTop: 14 }}>
            (000) 000-0000
            <br />
            Tuesday to Sunday, 8 am to 8 pm
          </p>
        </Box>
      </div>

      <PageSections id="contact" />
    </div>
  );
}