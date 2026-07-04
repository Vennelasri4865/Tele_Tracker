import React from "react";
import { Link } from "react-router-dom";
import {
  FaPhoneAlt,
  FaTable,
  FaInfoCircle,
} from "react-icons/fa";

import logo from "../assets/logo.jpg";
import "../styles/Navbar.css";

function Navbar() {

  const highlightSection = (id) => {

    const section = document.getElementById(id);

    if (section) {

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      section.classList.add("highlight");

      setTimeout(() => {
        section.classList.remove("highlight");
      }, 1000);

    }

  };

  return (

    <nav className="navbar">

      <div className="logo">

        <img
          src={logo}
          alt="Telecom Logo"
          className="logo-image"
        />

        <span>TeleTracker</span>

      </div>

      <ul className="nav-links">

        <li>

          <button
            className="nav-btn"
            onClick={() => highlightSection("form")}
          >
            <FaPhoneAlt className="nav-icon" />
            Add Call
          </button>

        </li>

        <li>

          <button
            className="nav-btn"
            onClick={() => highlightSection("records")}
          >
            <FaTable className="nav-icon" />
            Records
          </button>

        </li>

        <li>

          <Link to="/about">
            <FaInfoCircle className="nav-icon" />
            About
          </Link>

        </li>

      </ul>

    </nav>

  );

}

export default Navbar;