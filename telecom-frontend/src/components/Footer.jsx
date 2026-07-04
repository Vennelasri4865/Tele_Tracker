import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaGlobe
} from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {

  return (

    <footer className="footer">

      

      <div className="footer-info">

        <p>
          <FaPhoneAlt className="footer-icon" />
          +91 9876543210
        </p>

        <p>
          <FaEnvelope className="footer-icon" />
          support@telecom.com
        </p>

        <p>
          <FaGlobe className="footer-icon" />
          www.telecombilling.com
        </p>

      </div>

      <hr />

      <p className="copyright">
        © 2026 All Rights Reserved
      </p>

    </footer>

  );

}

export default Footer;