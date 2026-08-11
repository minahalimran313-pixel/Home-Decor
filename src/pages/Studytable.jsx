import { useNavigate } from "react-router-dom";
import React, { useEffect } from "react";
import styles from "../styles/Studytable.module.css";

const StudyTable = () => {
  const navigate = useNavigate();
   // Page open hotay hi top par scroll karay ga
 useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className={styles.container}>
      {/* Back Button */}
      <button className={styles.backBtn} onClick={() => navigate("/Home")}>
        ← BACK TO HOME
      </button>

      <div className={styles.contentLayout}>
        {/* Left Column: Image Section */}
        <div className={styles.imageSection}>
          <img
            src="https://i.pinimg.com/736x/89/4c/d5/894cd5a69033ddcadef81a96350e1229.jpg" // Concept 2 image URL
            alt="Ergonomic Study Table Setup"
            className={styles.bedroomImg}
          />
        </div>

        {/* Right Column: Text Information */}
        <div className={styles.detailsSection}>
          <span className={styles.categoryTag}>INTERIOR DESIGN CONCEPT</span>
          <h1 className={styles.title}>MINIMALIST STUDY & WORKSPACE</h1>

          {/* Detailed Paragraph Description */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>PROJECT OVERVIEW</h3>
            <p className={styles.desc}>
              This study workspace concept focuses on creating a distraction-free, 
              highly ergonomic environment designed for deep focus and productivity. 
              By pairing a sleek oak study desk with integrated cable management, soft 
              task lighting, and structured floating wall storage, the design achieves 
              a clean aesthetic balance. Neutral tones combined with subtle natural textures 
              ensure that long study or work sessions feel comfortable, organized, and mentally refreshing.
            </p>
          </div>

          {/* Design Theory & Philosophy */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>DESIGN THEORY & PHILOSOPHY</h3>
            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <strong>Focus-Oriented Layout:</strong> Positioned to maximize natural light 
                while minimizing glare, reducing visual noise to promote deep concentration.
              </li>
              <li className={styles.featureItem}>
                <strong>Ergonomic Comfort:</strong> Features a human-centric height setup, 
                supportive seating posture alignment, and accessible reach zones for daily essentials.
              </li>
              <li className={styles.featureItem}>
                <strong>Layered Task Lighting:</strong> Uses adjustable warm desk illumination 
                combined with ambient wall backlighting to protect against eye fatigue during evening sessions.
              </li>
              <li className={styles.featureItem}>
                <strong>Concealed Wire Management:</strong> In-desk routing and hidden power outlets 
                keep surface cables completely out of sight for a clutter-free desk surface.
              </li>
              <li className={styles.featureItem}>
                <strong>Organic Accents:</strong> Small potted greenery and natural wood surfaces bring 
                biophilic elements into the study area, reducing strain and enhancing air vitality.
              </li>
            </ul>
          </div>

          {/* Pricing & Material Summary */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>ESTIMATED MATERIAL & COST SUMMARY</h3>
            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <strong>Solid White Oak Floating Desk Table:</strong> Matte sealant & cable port — $320
              </li>
              <li className={styles.featureItem}>
                <strong>Ergonomic Mid-Century Desk Chair:</strong> Breathable fabric & lumbar support — $190
              </li>
              <li className={styles.featureItem}>
                <strong>Adjustable Architectural LED Desk Lamp:</strong> Dimmable warm spectrum — $65
              </li>
              <li className={styles.featureItem}>
                <strong>Minimalist Floating Wall Shelf Unit:</strong> Matching oak finish — $85
              </li>
              <li className={styles.featureItem}>
                <strong>Under-Desk Cable Organizer Tray Kit:</strong> Steel power bar mount — $35
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyTable;