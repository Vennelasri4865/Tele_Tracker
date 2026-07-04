import React from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import "../styles/About.css";

import background from "../assets/background.jpg";
import logo from "../assets/logo.jpg";

function About() {
  return (
    <div
      className="about-page"
      style={{ backgroundImage: `url(${background})` }}
    >
      <div className="about-overlay">
        <div className="about-card">

          {/* Back Button */}

          <div className="back-home">
            <Link to="/">
              <FaArrowLeft />
              Back to Home
            </Link>
          </div>

          {/* Logo */}

          <img
            src={logo}
            alt="Telecom Logo"
            className="about-logo"
          />

          {/* Heading */}

          <h1>Telecom Billing System</h1>

          <h3>About This Application</h3>

          {/* Description */}

          <p>
            Telecom Billing System is a Full Stack Java application
            developed using <b>React</b>, <b>Spring Boot</b>, and
            <b> MySQL</b>. It enables telecom operators to efficiently
            manage customer call records and billing information through
            a modern, responsive, and user-friendly interface.
          </p>
          <p>
  This application automatically calculates call charges based on the
  selected telecom plan, call duration, free minutes, and peak/off-peak
  rates. Users can add new call records, update existing records, search
  customers instantly, and view complete billing details in a structured
  table. The automatic billing calculation minimizes manual effort and
  reduces billing errors.
</p>

<p>
  The backend is built using Spring Boot REST APIs with Spring Data JPA,
  providing secure and efficient communication between the frontend and
  the MySQL database. React.js offers a responsive and interactive user
  interface, while MySQL ensures reliable storage and retrieval of billing
  records. Together, these technologies create a robust, scalable, and
  maintainable application.
</p>

<p>
  This project demonstrates essential Full Stack Java development concepts,
  including CRUD operations, RESTful API integration, database connectivity,
  component-based frontend development, and responsive UI design. It serves
  as an excellent learning project for understanding real-world telecom
  billing systems and enterprise application development.
</p>

          <p>
            Users can easily create, update, search, and manage telecom
            billing records. The application automatically calculates
            peak charges, off-peak charges, and total billing based on
            customer plans, call duration, and free minute allowances.
          </p>

          <p>
            This project demonstrates CRUD operations, REST APIs,
            Spring Data JPA, MySQL database connectivity, and React
            frontend integration. It serves as a complete Full Stack
            Java project suitable for learning and real-world telecom
            billing scenarios.
          </p>

          {/* Features */}

          <div className="features">

           <h3>Key Features</h3>

<ul>

  <li>📞 Add and Manage Customer Call Records</li>

  <li>💰 Automatic Bill Calculation Based on Telecom Plans</li>

  <li>⏱ Calculates Peak and Off-Peak Call Charges</li>

  <li>🎁 Supports Free Minute Allowances</li>

  <li>🔍 Instant Customer Search Functionality</li>

  <li>✏️ Edit Existing Billing Records</li>

  <li>🗑 Delete Unwanted Records</li>

  <li>📊 Display Billing Records in a Dynamic Table</li>

  <li>🌐 Spring Boot REST API Integration</li>

  <li>💾 MySQL Database Connectivity</li>

  <li>⚛ Responsive React.js Frontend</li>

  <li>🔒 Scalable and User-Friendly Design</li>

</ul>
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;