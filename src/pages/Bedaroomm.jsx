import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Bedroom.module.css";

const Bedroom = () => {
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
            src="https://i.pinimg.com/1200x/08/b8/f1/08b8f1df38ccc7d6e4fa461d97b57a27.jpg"
            alt="Bedroom View"
            className={styles.bedroomImg}
          />
        </div>

        {/* Right Column: Text Information */}
        <div className={styles.detailsSection}>
          <span className={styles.categoryTag}>INTERIOR DESIGN CONCEPT</span>
          <h1 className={styles.title}>COZY MINIMALIST BEDROOM</h1>
          
          {/* Detailed Paragraph Description */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>PROJECT OVERVIEW</h3>
            <p className={styles.desc}>
              This interior design project represents a perfect blend of modern minimalism and warm, 
              inviting elements. The core objective was to create a sanctuary-like space that promotes 
              relaxation while maintaining a highly functional and uncluttered layout. By focusing on 
              clean architectural lines and stripping away unnecessary ornamentation, the room achieves 
              a serene aesthetic balance. The integration of continuous, soft textures and a careful 
              selection of furniture ensures that the minimalist theme feels deeply comfortable, 
              sophisticated, and tailored for everyday luxury.
            </p>
          </div>

          {/* Design Theory & Philosophy */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>DESIGN THEORY & PHILOSOPHY</h3>
            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <strong>Spatial Harmony & Balance:</strong> The furniture placement follows a strict symmetrical 
                layout around the central axis of the bed, creating visual stability and a sense of natural 
                equilibrium that immediately calms the mind upon entering.
              </li>
              <li className={styles.featureItem}>
                <strong>Ambient Lighting Psychology:</strong> Instead of harsh direct lighting, the space utilizes 
                layered, indirect architectural lighting. The warm LED backlighting behind the headboard and 
                the linear ceiling strips reduce eye strain and signal the brain to unwind.
              </li>
              <li className={styles.featureItem}>
                <strong>Biophilic Design Integration:</strong> Organic elements are intentionally woven into the 
                room through triptych botanical artwork and earthy textures. This connection to nature enhances 
                air clarity perception and introduces subtle, restorative outdoor aesthetics.
              </li>
              <li className={styles.featureItem}>
                <strong>Monochromatic Depth Strategy:</strong> Rather than relying on multiple vibrant colors, 
                the design creates contrast through a graduation of neutral shades, mixing deep greens with soft 
                creams to give the walls and furniture an elegant, multi-layered depth.
              </li>
              <li className={styles.featureItem}>
                <strong>Ergonomic Functionality:</strong> Every piece serves a dual purpose. Symmetrical floating 
                bedside tables keep the floor space open and easy to clean, while custom built-in floor-to-ceiling 
                wardrobes conceal storage completely to avoid visual clutter.
              </li>
              <li className={styles.featureItem}>
                <strong>Material Selection & Tactility:</strong> The interaction between matte wall finishes, smooth 
                wooden elements, and soft fabrics forms a rich tactile experience. This contrast adds physical and 
                visual warmth, ensuring the minimalist environment never feels cold or sterile.
              </li>
            </ul>
          </div>

          {/* Pricing & Material Summary */}
          <div className={styles.infoBlock}>
            <h3 className={styles.blockTitle}>ESTIMATED MATERIAL & COST SUMMARY</h3>
            <ul className={styles.featuresList}>
              <li className={styles.featureItem}><strong>Custom Curved Accent Headboard:</strong> Premium wood upholstery with backlight — $450</li>
              <li className={styles.featureItem}><strong>Floating Minimalist Nightstands:</strong> Crafted oak matte finish (Pair) — $180</li>
              <li className={styles.featureItem}><strong>Modern Drop-Pendant Fixtures:</strong> Warm glass globes with brushed brass — $120</li>
              <li className={styles.featureItem}><strong>Framed Botanical Art Collection:</strong> 3-piece linen paper prints — $85</li>
              <li className={styles.featureItem}><strong>Smart Linear COB LED Strip Setup:</strong> Seamless ceiling integration — $95</li>
            </ul>
          </div>
        </div> 
      </div> 
    </div> 
  );
};

export default Bedroom;