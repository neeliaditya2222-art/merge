import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import MergeLogo from '../Brand/MergeLogo';
import styles from './Footer.module.css';

const Footer = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandInfo}>
          <Link to="/" className={styles.logo}>
            <MergeLogo size={28} />
          </Link>
          <p className={styles.tagline}>One Workspace. Everything Connected.</p>
          <p className={styles.description}>
            Bring your emails, meetings, tasks, workflows, and intelligent assistance together in one unified workspace.
          </p>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.linksTitle}>Product</h4>
          <button onClick={() => scrollTo('features')} className={styles.link}>Features</button>
          <button onClick={() => scrollTo('about')} className={styles.link}>About</button>
          <button onClick={() => scrollTo('contact')} className={styles.link}>Contact</button>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.linksTitle}>Workspace</h4>
          <Link to="/signup" className={styles.link}>Get Started</Link>
          <Link to="/login" className={styles.link}>Sign In</Link>
          <Link to="/help" className={styles.link}>Help & Support</Link>
        </div>

        <div className={styles.linksGroup}>
          <h4 className={styles.linksTitle}>Get in Touch</h4>
          <p className={styles.contactText}>Questions about MERGE Workspace? Reach out to our team.</p>
          <a href="mailto:support@mergeworkspace.com" className={styles.contactBtn}>
            <Mail size={15} />
            support@mergeworkspace.com
          </a>
        </div>
      </div>
      <div className={`container ${styles.bottomBar}`}>
        <p>&copy; {new Date().getFullYear()} MERGE Workspace. All rights reserved.</p>
        <span className={styles.monoTag}>One Workspace. Everything Connected.</span>
      </div>
    </footer>
  );
};

export default Footer;
