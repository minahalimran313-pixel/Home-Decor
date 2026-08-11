import React from 'react';
import styles from "../styles/Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Column 1: About */}
        <div className={styles.column}>
          <h3>INTERIOR DESIGN</h3>
          <p>We create modern and creative concepts for your living spaces.</p>
          <div className={styles.socials}>
            <a href="#">FB</a>
            <a href="#">IG</a>
            <a href="#">TW</a>
          </div>
        </div>

        {/* Column 2: Links */}
        <div className={styles.column}>
          <h3>Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className={styles.column}>
          <h3>Contact</h3>
          <p>📍 123 Interior Street</p>
          <p>📞 +1 234 567 890</p>
          <p>✉️ info@design.com</p>
        </div>

        {/* Column 4: Newsletter */}
        <div className={styles.column}>
          <h3>Newsletter</h3>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your Email" />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>

      </div>

      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Modern Home Decores. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;