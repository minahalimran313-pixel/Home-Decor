//import React from 'react';
import styles from "../styles/Contact.module.css";

const Contact = () => {
  return (
    <div className={styles.contactContainer}>
      {/* 1. Header Hero Section */}
      <section className={styles.contactHero}>
        <h1>GET IN TOUCH</h1>
        <p>Let’s start collaborating on your next dream interior project.</p>
      </section>

      {/* 2. Main Contact Grid */}
      <section className={styles.contactMain}>
        {/* Left Side: Info */}
        <div className={styles.infoSide}>
          <span className={styles.tagline}>CONTACT US</span>
          <h2>We’d Love to Hear From You</h2>
          <p className={styles.infoDesc}>
            Have a question, feedback, or a project in mind? Fill out the form
            or reach out to us directly through the channels below.
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <span>📍</span>
              <div>
                <h4>Our Studio</h4>
                <p>123 Interior Design St, Susan road Faisalabad</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span>📞</span>
              <div>
                <h4>Call Us</h4>
                <p>+0300 567-890</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span>✉️</span>
              <div>
                <h4>Email Us</h4>
                <p>hello@homedecorstudio.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className={styles.formSide}>
          <form
            className={styles.contactForm}
            onSubmit={(e) => e.preventDefault()}
          >
            <div className={styles.inputGroup}>
              <label>Your Name</label>
              <input type="text" placeholder="Muhammad Ali" required />
            </div>
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input type="email" placeholder="ali@123.com" required />
            </div>
            <div className={styles.inputGroup}>
              <label>Your Message</label>
              <textarea
                rows="5"
                placeholder="Tell us about your project..."
                required
              ></textarea>
            </div>
            <button type="submit" className={styles.submitBtn}>
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Contact;
