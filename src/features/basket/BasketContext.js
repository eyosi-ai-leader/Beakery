import { createContext, useContext, useState } from "react";

const BasketContext = createContext();
export const useBasket = () => useContext(BasketContext);

export function BasketProvider({ children }) {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  const total = items.reduce((t, x) => t + x.price, 0);

  const addItem = (item) => {
    const next = [...items, item];
    const sum = next.reduce((t, x) => t + x.price, 0);
    setItems(next);
    setMessage(next.map((x) => `${x.name} $${x.price}`).join("\n") + `\nTotal $${sum}`);
  };

  return (
    <BasketContext.Provider value={{ items, total, message, setMessage, addItem }}>
      {children}
    </BasketContext.Provider>
  );
}