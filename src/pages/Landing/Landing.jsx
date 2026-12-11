import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  FileText,
  FileSearch,
  MessageSquare,
  GitBranch,
  CheckSquare,
  Send,
  Shield,
  Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MergeLogo from '../../components/Brand/MergeLogo';
import styles from './Landing.module.css';
import { API_BASE_URL } from '../../config/api';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } }
};

const Landing = () => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactStatus, setContactStatus] = useState({ type: '', message: '' });

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactLoading(true);
    setContactStatus({ type: '', message: '' });
    try {
      const res = await fetch(`${API_BASE_URL}/api/support`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          subject: contactForm.subject,
          description: contactForm.message,
          priority: 'Medium'
        })
      });
      if (!res.ok) throw new Error('Failed to send message');
      setContactStatus({ type: 'success', message: "Message sent successfully! We'll get back to you soon." });
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setContactStatus({ type: 'error', message: 'Failed to send message. Please try again or email us directly.' });
    } finally {
      setContactLoading(false);
      setTimeout(() => setContactStatus({ type: '', message: '' }), 5000);
    }
  };

  const features = [
    {
      icon: <Mail size={20} />,
      tag: 'COMMS',
      title: 'Email Generator',
      desc: 'Compose structured, tone-calibrated emails from brief prompts and key points.'
    },
    {
      icon: <FileText size={20} />,
      tag: 'NOTES',
      title: 'Meeting Notes',
      desc: 'Convert raw transcripts and messy notes into clear summaries, decisions, and action items.'
    },
    {
      icon: <CheckSquare size={20} />,
      tag: 'PLANNING',
      title: 'Task Breakdown',
      desc: 'Turn complex project descriptions into organized, prioritized, actionable task hierarchies.'
    },
    {
      icon: <GitBranch size={20} />,
      tag: 'PROCESS',
      title: 'Workflow Creator',
      desc: 'Design step-by-step operational workflows from plain-language process descriptions.'
    },
    {
      icon: <FileSearch size={20} />,
      tag: 'ANALYSIS',
      title: 'Analyzer',
      desc: 'Upload PDFs and documents to extract structured insights, findings, and summaries.'
    },
    {
      icon: <MessageSquare size={20} />,
      tag: 'ASSISTANT',
      title: 'Luma AI',
      desc: 'Work alongside a conversational assistant with persistent history across your workspace.'
    }
  ];

  const previewTools = [
    { name: 'Dashboard', active: true },
    { name: 'Email Generator', active: false },
    { name: 'Meeting Notes', active: false },
    { name: 'Task Breakdown', active: false },
    { name: 'Workflow Creator', active: false },
    { name: 'Analyzer', active: false },
    { name: 'Luma AI', active: false }
  ];

  return (
    <div className={styles.landing}>
      {/* ====== HERO ====== */}
      <section id="hero" className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <motion.div initial="hidden" animate="visible" variants={stagger} className={styles.heroContent}>
            <motion.div variants={fadeUp} className={styles.heroBadge}>
              <span className={styles.badgeDot} />
              <span>MERGE WORKSPACE</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className={styles.heroTitle}>
              One Workspace.
              <br />
              Everything Connected.
            </motion.h1>

            <motion.p variants={fadeUp} className={styles.heroSubtitle}>
              Bring your emails, meetings, tasks, workflows and intelligent assistance together in one beautifully organized workspace.
            </motion.p>

            <motion.div variants={fadeUp} className={styles.heroActions}>
              <Link to="/signup">
                <button className={styles.primaryBtn}>
                  Get Started <ArrowRight size={17} />
                </button>
              </Link>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore MERGE
              </button>
            </motion.div>

            <motion.div variants={fadeUp} className={styles.heroPillars}>
              <div className={styles.pillarItem}>
                <CheckCircle2 size={16} className={styles.pillarIcon} />
                <span>Unified AI Workspace</span>
              </div>
              <div className={styles.pillarItem}>
                <Layers size={16} className={styles.pillarIcon} />
                <span>Six Integrated Tools</span>
              </div>
              <div className={styles.pillarItem}>
                <Shield size={16} className={styles.pillarIcon} />
                <span>Private Account History</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Realistic MERGE Workspace Interface Preview */}
          <motion.div
            className={styles.heroPreview}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <div className={styles.previewWindow}>
              <div className={styles.previewHeader}>
                <div className={styles.previewDots}>
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.previewUrl}>app.mergeworkspace.com/dashboard</div>
              </div>
              <div className={styles.previewBody}>
                <aside className={styles.previewSidebar}>
                  <div className={styles.previewBrand}>
                    <MergeLogo size={20} compact />
                  </div>
                  <div className={styles.previewNavList}>
                    {previewTools.map((t) => (
                      <div key={t.name} className={`${styles.previewNavItem} ${t.active ? styles.previewNavActive : ''}`}>
                        <span className={styles.previewNavDot} />
                        <span>{t.name}</span>
                      </div>
                    ))}
                  </div>
                </aside>
                <div className={styles.previewMain}>
                  <div className={styles.previewTopRow}>
                    <div>
                      <span className={styles.previewEyebrow}>WORKSPACE OVERVIEW</span>
                      <h3 className={styles.previewHeading}>Bring Everything Together</h3>
                    </div>
                    <span className={styles.previewStatusChip}>Connected</span>
                  </div>
                  <div className={styles.previewCards}>
                    <div className={styles.previewCard}>
                      <span className={styles.previewCardLabel}>EMAILS</span>
                      <strong className={styles.previewCardTitle}>Email Generator</strong>
                      <span className={styles.previewCardMeta}>Tone & key points</span>
                    </div>
                    <div className={styles.previewCard}>
                      <span className={styles.previewCardLabel}>MEETINGS</span>
                      <strong className={styles.previewCardTitle}>Meeting Notes</strong>
                      <span className={styles.previewCardMeta}>Decisions & actions</span>
                    </div>
                    <div className={styles.previewCard}>
                      <span className={styles.previewCardLabel}>PLANNING</span>
                      <strong className={styles.previewCardTitle}>Task Breakdown</strong>
                      <span className={styles.previewCardMeta}>Structured subtasks</span>
                    </div>
                    <div className={styles.previewCard}>
                      <span className={styles.previewCardLabel}>SYSTEMS</span>
                      <strong className={styles.previewCardTitle}>Workflow Creator</strong>
                      <span className={styles.previewCardMeta}>Step-by-step flows</span>
                    </div>
                  </div>
                  <div className={styles.previewFooterRow}>
                    <span>Analyzer &bull; Luma AI</span>
                    <span>Light & Dark Themes</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====== FEATURES ====== */}
      <section id="features" className={styles.features}>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <span className={styles.sectionBadge}>Capabilities</span>
            <h2 className={styles.sectionTitle}>Six specialized tools in one connected workspace</h2>
            <p className={styles.sectionSubtitle}>
              Every core productivity capability lives side-by-side with shared navigation, history, and consistent design.
            </p>
          </motion.div>

          <motion.div
            className={styles.featureGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            {features.map((feature, i) => (
              <motion.div key={i} variants={fadeUp} className={styles.featureCard}>
                <div className={styles.featureCardTop}>
                  <div className={styles.featureIcon}>{feature.icon}</div>
                  <span className={styles.featureTag}>{feature.tag}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ====== ABOUT ====== */}
      <section id="about" className={styles.about}>
        <div className="container">
          <motion.div
            className={styles.aboutGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className={styles.aboutContent}>
              <span className={styles.sectionBadge}>Philosophy</span>
              <h2 className={styles.sectionTitle}>
                Different tools. Different tasks.
                <br />
                One connected workspace.
              </h2>
              <p className={styles.aboutDesc}>
                MERGE Workspace eliminates fragmented tabs by unifying communication, planning, document analysis, workflow design, and AI assistance under a single cohesive interface.
              </p>
              <ul className={styles.benefitsList}>
                <li>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>Dedicated workspaces for emails, meeting notes, tasks, and workflows.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>Full document analysis for PDFs, DOCX, and text files.</span>
                </li>
                <li>
                  <CheckCircle2 size={18} className={styles.checkIcon} />
                  <span>Conversational assistance with Luma AI and persistent chat history.</span>
                </li>
                <li>
                  <Shield size={18} className={styles.checkIcon} />
                  <span>Authenticated workspace with saved history and activity tracking.</span>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className={styles.aboutArchitecture}>
              <div className={styles.archHeader}>
                <span className={styles.archLabel}>WORKSPACE ARCHITECTURE</span>
                <span className={styles.archStatus}>Unified Shell</span>
              </div>
              <div className={styles.archRows}>
                <div className={styles.archRow}>
                  <span className={styles.archStep}>01</span>
                  <div>
                    <strong>Input & Context</strong>
                    <p>Upload documents, paste meeting transcripts, or describe goals.</p>
                  </div>
                </div>
                <div className={styles.archRow}>
                  <span className={styles.archStep}>02</span>
                  <div>
                    <strong>Structured Processing</strong>
                    <p>Dedicated tools convert raw input into emails, tasks, notes, or flows.</p>
                  </div>
                </div>
                <div className={styles.archRow}>
                  <span className={styles.archStep}>03</span>
                  <div>
                    <strong>Saved Workspace History</strong>
                    <p>Review, search, copy, and export results directly from your account.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== CONTACT ====== */}
      <section id="contact" className={styles.contact}>
        <div className="container">
          <motion.div
            className={styles.sectionHeader}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
          >
            <span className={styles.sectionBadge}>Contact</span>
            <h2 className={styles.sectionTitle}>Get in touch</h2>
            <p className={styles.sectionSubtitle}>Have a question or need assistance? Send us a message directly.</p>
          </motion.div>

          <motion.div
            className={styles.contactGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            <motion.form variants={fadeUp} className={styles.contactForm} onSubmit={handleContactSubmit}>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={contactForm.name}
                    onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={contactForm.email}
                    onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                  />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="How can we help?"
                  value={contactForm.subject}
                  onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Tell us more..."
                  rows={5}
                  value={contactForm.message}
                  onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                />
              </div>
              {contactStatus.message && (
                <div className={`${styles.formAlert} ${contactStatus.type === 'error' ? styles.alertError : styles.alertSuccess}`}>
                  {contactStatus.message}
                </div>
              )}
              <button type="submit" className={styles.primaryBtn} disabled={contactLoading} style={{ width: '100%', justifyContent: 'center' }}>
                {contactLoading ? 'Sending...' : <><Send size={16} /> Send Message</>}
              </button>
            </motion.form>

            <motion.div variants={fadeUp} className={styles.contactInfo}>
              <div className={styles.contactInfoCard}>
                <div className={styles.contactInfoIcon}><Mail size={20} /></div>
                <div>
                  <h4>Email Us</h4>
                  <a href="mailto:support@mergeworkspace.com">support@mergeworkspace.com</a>
                </div>
              </div>
              <div className={styles.contactInfoCard}>
                <div className={styles.contactInfoIcon}><Clock size={20} /></div>
                <div>
                  <h4>Response Time</h4>
                  <p>We typically respond within 24 hours</p>
                </div>
              </div>
              <div className={styles.contactHighlight}>
                <h4>Ready to bring everything together?</h4>
                <p>Create your MERGE Workspace account to access all six productivity tools.</p>
                <Link to="/signup" className={styles.primaryBtn} style={{ marginTop: '0.75rem', display: 'inline-flex' }}>
                  Get Started <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ====== CTA ====== */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div>
              <h2>Bring Everything Together.</h2>
              <p>Start organizing your emails, meetings, tasks, documents, and workflows in MERGE Workspace.</p>
            </div>
            <div className={styles.ctaActions}>
              <Link to="/signup">
                <button className={styles.primaryBtn}>
                  Get Started <ArrowRight size={17} />
                </button>
              </Link>
              <Link to="/login">
                <button className={styles.secondaryBtn}>Sign In</button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
