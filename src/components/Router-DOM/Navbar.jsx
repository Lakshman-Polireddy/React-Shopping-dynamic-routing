import React from "react";
import "../../App.css";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/home", label: "Home", end: true },
  { to: "/product", label: "Product" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  return (
    <nav className="nav-container" aria-label="Primary">
      <ul className="nav-list">
        {navItems.map(({ to, label, end }) => (
          <li className="nav-item" key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
