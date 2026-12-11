import { useState, useEffect } from 'react';
import Card from '../../components/Card/Card';
import {
  Clock,
  Zap,
  Bot,
  ArrowRight,
  Loader2,
  Sparkles,
  FileText,
  FileSearch,
  Mail,
  GitBranch,
  CheckSquare
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import styles from './DashboardPages.module.css';
import { useAuth } from '../../context/AuthContext';
import { API_BASE_URL } from '../../config/api';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { currentUser, dbUser } = useAuth();
  const [stats, setStats] = useState({
    tasksAutomated: 0,
    completedNotes: 0,
    hoursSaved: 0,
    emailsGenerated: 0,
    workflowsCreated: 0,
    aiChats: 0
  });
  const [activities, setActivities] = useState([]);
  const [recentChats, setRecentChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!currentUser) return;
      try {
        const token = await currentUser.getIdToken();
        const headers = {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        };

        const [statsRes, activityRes, chatsRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/users/stats`, { headers }),
          fetch(`${API_BASE_URL}/api/activities/user/${currentUser.uid}`, { headers }),
          fetch(`${API_BASE_URL}/api/chat`, { headers })
        ]);

        if (statsRes.ok) setStats(await statsRes.json());
        if (activityRes.ok) setActivities(await activityRes.json());
        if (chatsRes.ok) setRecentChats((await chatsRes.json()).slice(0, 4));
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [currentUser, dbUser]);

  const firstName = dbUser?.name?.split(' ')[0] || currentUser?.displayName?.split(' ')[0] || 'User';

  const tools = [
    { name: 'Email Generator', desc: 'Draft professional emails', path: '/dashboard/automation/email', icon: <Mail size={19} />, color: '#244B42' },
    { name: 'Meeting Notes', desc: 'Summarize transcripts', path: '/dashboard/automation/notes', icon: <FileText size={19} />, color: '#246A4D' },
    { name: 'Task Breakdown', desc: 'Split projects into tasks', path: '/dashboard/automation/tasks', icon: <CheckSquare size={19} />, color: '#C99F62' },
    { name: 'Workflow Creator', desc: 'Design structured flows', path: '/dashboard/automation/workflow', icon: <GitBranch size={19} />, color: '#4E7A65' },
    { name: 'Analyzer', desc: 'Extract insights from files', path: '/dashboard/documents', icon: <FileSearch size={19} />, color: '#244B42' },
    { name: 'Luma AI', desc: 'Conversational assistant', path: '/dashboard/chat?new=true', icon: <Bot size={19} />, color: '#C99F62' }
  ];

  return (
    <motion.div
      className={styles.page}
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* Welcome Header Banner */}
      <motion.div
        variants={itemVariants}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          padding: '1.5rem 1.75rem',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', color: 'var(--color-accent-gold)', textTransform: 'uppercase' }}>
            MERGE Workspace
          </span>
          <h1 className={styles.pageTitle} style={{ margin: '0.2rem 0 0.3rem' }}>
            Welcome back, {firstName}
          </h1>
          <p className={styles.pageSubtitle} style={{ margin: 0 }}>
            One Workspace. Everything Connected. Pick a tool or continue your recent work.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/dashboard/chat?new=true" className={styles.quickActionCard} style={{ padding: '0.625rem 1.05rem' }}>
            <Bot size={17} />
            <span>New Chat</span>
          </Link>
          <Link to="/dashboard/documents" className={styles.quickActionCard} style={{ padding: '0.625rem 1.05rem' }}>
            <FileSearch size={17} />
            <span>Analyze Doc</span>
          </Link>
        </div>
      </motion.div>

      {/* 4 Key Metrics */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}
      >
        <Link to="/dashboard/automation/tasks" style={{ textDecoration: 'none' }}>
          <Card className={styles.statCard}>
            <div className={styles.statIcon}>
              <Zap size={20} />
            </div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>Tasks Automated</p>
              <h3 className={styles.statValue}>{loading ? <Loader2 size={18} className="spin" /> : stats.tasksAutomated}</h3>
            </div>
          </Card>
        </Link>

        <Link to="/dashboard/automation/email" style={{ textDecoration: 'none' }}>
          <Card className={styles.statCard}>
            <div className={styles.statIcon}>
              <Mail size={20} />
            </div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>Emails Generated</p>
              <h3 className={styles.statValue}>{loading ? <Loader2 size={18} className="spin" /> : stats.emailsGenerated}</h3>
            </div>
          </Card>
        </Link>

        <Link to="/dashboard/automation/workflow" style={{ textDecoration: 'none' }}>
          <Card className={styles.statCard}>
            <div className={styles.statIcon}>
              <GitBranch size={20} />
            </div>
            <div className={styles.statInfo}>
              <p className={styles.statLabel}>Workflows</p>
              <h3 className={styles.statValue}>{loading ? <Loader2 size={18} className="spin" /> : stats.workflowsCreated}</h3>
            </div>
          </Card>
        </Link>

        <Card className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--color-accent-gold)' }}>
            <Clock size={20} />
          </div>
          <div className={styles.statInfo}>
            <p className={styles.statLabel}>Hours Saved</p>
            <h3 className={styles.statValue}>{loading ? <Loader2 size={18} className="spin" /> : stats.hoursSaved}</h3>
          </div>
        </Card>
      </motion.div>

      {/* Main Split: Left (Tools + Recent Chats) | Right (Activity Feed) */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.25rem',
          alignItems: 'start'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <Card className={styles.recentSection}>
            <h3 className={styles.sectionTitle} style={{ marginTop: 0, marginBottom: '1rem' }}>Workspace Tools</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.75rem' }}>
              {tools.map(tool => (
                <Link
                  key={tool.name}
                  to={tool.path}
                  className={styles.compactCard}
                  style={{ textDecoration: 'none', color: 'inherit', padding: '0.85rem 0.95rem', gap: '0.85rem' }}
                >
                  <div
                    style={{
                      color: tool.color,
                      background: 'var(--color-accent-soft)',
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}
                  >
                    {tool.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-main)' }}>{tool.name}</p>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{tool.desc}</p>
                  </div>
                  <ArrowRight size={15} color="var(--text-muted)" />
                </Link>
              ))}
            </div>
          </Card>

          <Card className={styles.recentSection}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 className={styles.sectionTitle} style={{ margin: 0 }}>Recent Chats</h3>
              <Link to="/dashboard/chat" style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-primary)', textDecoration: 'none' }}>View all</Link>
            </div>
            <div className={styles.activityList}>
              {loading ? (
                <div style={{ textAlign: 'center', padding: '1rem' }}><Loader2 size={20} className="spin" /></div>
              ) : recentChats.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', margin: '1rem 0' }}>No recent chats yet.</p>
              ) : (
                recentChats.map(chat => (
                  <div key={chat._id} className={styles.compactCard} onClick={() => navigate('/dashboard/chat')}>
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <p style={{ margin: 0, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-main)' }}>{chat.title}</p>
                      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(chat.updatedAt).toLocaleString()}</p>
                    </div>
                    <ArrowRight size={15} color="var(--text-muted)" />
                  </div>
                ))
              )}
            </div>
          </Card>
        </div>

        <Card className={styles.recentSection}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
            <h3 className={styles.sectionTitle} style={{ margin: 0 }}>Activity Feed</h3>
          </div>
          <div className={styles.activityList} style={{ maxHeight: '460px', overflowY: 'auto' }}>
            {loading ? (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                <Loader2 size={22} className="spin" />
              </div>
            ) : activities.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem 1rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                <Sparkles size={28} style={{ marginBottom: '0.75rem', color: 'var(--color-accent-gold)' }} />
                <p style={{ margin: 0 }}>No activity yet.</p>
              </div>
            ) : (
              activities.map(activity => (
                <div key={activity._id} className={styles.activityItem}>
                  <div className={styles.activityDot}></div>
                  <div className={styles.activityContent}>
                    <p><strong>{activity.action}</strong></p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{activity.details}</p>
                    <span className={styles.activityTime}>{new Date(activity.createdAt).toLocaleString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
