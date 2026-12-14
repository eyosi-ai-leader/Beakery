import { NavLink, Link } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/holidays", "Holidays"],
  ["/cakes", "Cake builder"],
  ["/events", "Celebrations"],
  ["/story", "Our story"],
  ["/shipping", "Delivery"],
  ["/contact", "Contact"],
];

export default function Navbar() {
  return (
    <header>
      <nav className="wrap" aria-label="Main">
        <Link className="logo" to="/">Mesob Sweets</Link>
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
