import { useNavigate } from "react-router-dom";
import React, { useEffect } from "react";
import styles from "../styles/Corner.module.css"; // or use Bedroom.module.css

const Corner = () => {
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
            src="https://i.pinimg.com/1200x/19/68/20/196820acbd4aeac3fcc19ab0d5651378.jpg" // Replace with your corner image URL
            alt="Illuminated Corner Shelving"
            className={styles.bedroomImg}
          />
        </div>

        {/* Right Column: Text Information */}
        <div className={styles.detailsSection}>
          <span className={styles.categoryTag}>INTERIOR DESIGN CONCEPT</span>
          <h1 className={styles.title}>ILLUMINATED CORNER DISPLAY</h1>

          {/* Detailed Paragraph Description */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>PROJECT OVERVIEW</h3>
            <p className={styles.desc}>
              This specialized corner design transforms an underutilized architectural junction 
              into a focal point of ambient warmth and natural greenery. Utilizing custom floating 
              wooden shelves with integrated warm downlighting, the concept optimizes vertical spatial 
              efficiency without taking up valuable floor real estate. The seamless blend of organic 
              foliage, rich wood grain finishes, and soft illumination brings balance, depth, and a calm, 
              sanctuary-like atmosphere to any living room or bedroom corner.
            </p>
          </div>

          {/* Design Theory & Philosophy */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>DESIGN THEORY & PHILOSOPHY</h3>
            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <strong>Vertical Space Optimization:</strong> Capitalizes on vertical wall area to draw 
                the eye upward, making compact or awkward room corners feel taller, open, and fully functional.
              </li>
              <li className={styles.featureItem}>
                <strong>Integrated Ambient Lighting:</strong> Built-in warm LED spotlights (2700K) installed 
                flush under each shelf eliminate harsh shadows, creating soft layer-by-layer illumination that 
                doubles as atmospheric night lighting.
              </li>
              <li className={styles.featureItem}>
                <strong>Biophilic Accent Layering:</strong> Combines trailing vining plants and structural potted 
                greens across multiple levels to introduce natural movement, air vitality, and restorative outdoor energy.
              </li>
              <li className={styles.featureItem}>
                <strong>Rhythmic Stacking & Proportions:</strong> Evenly spaced floating tiers establish a clean visual 
                rhythm while providing structured frames for curated decor pieces like clocks, books, and ceramics.
              </li>
              <li className={styles.featureItem}>
                <strong>Tactile Material Synergy:</strong> The contrast between smooth natural oak, matte ceramic pots, 
                and polished glass elements creates a tactile experience that prevents minimalist corners from feeling flat.
              </li>
              <li className={styles.featureItem}>
                <strong>Concealed Architectural Integration:</strong> Floating hardware and hidden wiring maintain 
                a seamless, clean look against the wall, reinforcing modern minimalist principles.
              </li>
            </ul>
          </div>

          {/* Pricing & Material Summary */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>ESTIMATED MATERIAL & COST SUMMARY</h3>
            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <strong>Custom Floating Oak Corner Shelves (Set of 5):</strong> Heavy-duty concealed brackets — $210
              </li>
              <li className={styles.featureItem}>
                <strong>Recessed Micro Puck LED Lights (Warm White):</strong> Dimmable low-voltage setup — $75
              </li>
              <li className={styles.featureItem}>
                <strong>Curated Potted Plant Ensemble:</strong> Ferns, trailing ivy, and ceramic planters — $65
              </li>
              <li className={styles.featureItem}>
                <strong>Minimalist Decorative Accents:</strong> Vintage tabletop clock & hardcover book set — $40
              </li>
              <li className={styles.featureItem}>
                <strong>In-Wall Wiring & Power Driver Module:</strong> Clean power integration kit — $50
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Corner;