import Layout from "./pages/Layout";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Home.module.css";

const Home = () => {
  const navigate = useNavigate(); // Navigation hook ko yahan initialize kiya

  return (
    <div className={styles.container}>
      {/* 1. Hero Section (Text Image Ke Upar) */}
      <section className={styles.heroSection}>
        <div className={styles.heroImgWrapper}>
          <img
            src="https://i.pinimg.com/736x/dd/c7/78/ddc7784dd18491d19659b09b192009ad.jpg"
            alt="Hero Decor"
          />
        </div>
        <div className={styles.heroOverlay}>
          <p className={styles.subtitle}>WELCOME TO INTERIOR DESIGN</p>
          <h1 className={styles.title}>
            MODERN
            <br />
            HOME DECORES
          </h1>
          <p className={styles.desc}>
            Transform your living spaces with elegant interior designs that
            blend style, comfort, and functionality. We create beautiful homes
            tailored to your personality, making every corner inspiring and
            timeless.
          </p>
          <div className={styles.btnGroup}>
            <button className={styles.btnPrimary}>GET STARTED</button>
            <button className={styles.btnSecondary}>LEARN MORE</button>
          </div>
        </div>
      </section>

      {/* 2. Creative Concepts Section */}
      <section className={styles.conceptsSection}>
        <h2 className={styles.sectionTitle}>
          WE MADE MODERN & CREATIVE CONCEPTS
        </h2>

        <div className={styles.conceptGrid}>
          {/* Pehli Image (Bedroom): Is par onClick lagaya hai jo /bedroom par navigate karega */}
          <img
            src="https://i.pinimg.com/736x/13/d1/f4/13d1f4478da2175b90e6fb89eced9c55.jpg"
            alt="Concept 1"
            onClick={() => navigate("/bedroom")}
            style={{ cursor: "pointer" }}
          />
          <img
            src="https://i.pinimg.com/736x/38/66/fd/3866fd169c4cc635cc6f9708606c3ab6.jpg"
            alt="Concept 2"
            onClick={() => navigate("/corner")} // <-- Ye navigate karwayega
        style={{ cursor: "pointer" }}        // Pointer cursor show hoga
          />
         <img
    src="https://i.pinimg.com/736x/d9/c4/f6/d9c4f646d978fecf08fee24cb73a1e1c.jpg"
    alt="Study Table Concept"
    onClick={() => navigate("/studytable")}
    style={{ cursor: "pointer" }}
  />
        </div>

        <button className={styles.btnPrimary}>GET STARTED</button>
        <p className={styles.footerText}>
          Crafting Elegant Interiors That Turn Every House into a Dream Home.
        </p>
      </section>
    </div>
  );
};

export default Home;