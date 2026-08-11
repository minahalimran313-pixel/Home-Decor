import React from 'react';
import styles from "../styles/About.module.css";

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      
      {/* 1. Header Hero Section */}
      <section className={styles.aboutHero}>
        <h1>ABOUT OUR STUDIO</h1>
        <p>Bringing your dream spaces to life with passion and precision.</p>
      </section>

      {/* 2. Story Section (Two Column Layout) */}
      <section className={styles.storySection}>
        <div className={styles.storyText}>
          <span className={styles.tagline}>WHO WE ARE</span>
          <h2>We Craft Spaces That Tell Your Unique Story</h2>
          <p>
            Founded with a vision to redefine modern living, our studio combines aesthetics 
            with functionality. We believe that every room has a personality, and our job 
            is to make it shine. From minimalist apartments to luxury villas, we tailor 
            our designs to your lifestyle.
          </p>
          <p>
            Our team of expert architects and interior designers work closely with you 
            from concept to execution, ensuring every detail is crafted to perfection.
          </p>
        </div>
        <div className={styles.storyImg}>
          <img 
            src="https://i.pinimg.com/736x/e9/44/03/e94403505fa0f1e61a5d086feac65139.jpg" 
            alt="Our working space" 
          />
        </div>
      </section>

      {/* 3. Achievements / Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.statBox}>
          <h3>250+</h3>
          <p>Projects Completed</p>
        </div>
        <div className={styles.statBox}>
          <h3>15+</h3>
          <p>Years Experience</p>
        </div>
        <div className={styles.statBox}>
          <h3>99%</h3>
          <p>Happy Clients</p>
        </div>
      </section>

    </div>
  );
};

export default About;