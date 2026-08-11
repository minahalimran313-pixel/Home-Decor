import React from "react";
import styles from "../styles/Header.module.css";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <h2>Interior Design</h2>
        <p>Modern Home Decor</p>
      </div>

     <nav>
        <ul className={styles.navLinks}>
          <li>
            <Link to="/Home">Home</Link>
          </li>

          <li>
            <Link to="/About">About</Link>
          </li>

          <li>
            <Link to="/Contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;