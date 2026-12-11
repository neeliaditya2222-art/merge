import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import MergeLogo from '../../components/Brand/MergeLogo';

const NotFound = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: 'var(--bg-main)',
      color: 'var(--text-main)',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <div style={{ marginBottom: '2rem' }}>
        <MergeLogo size={32} />
      </div>

      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        letterSpacing: '0.1em',
        color: 'var(--color-accent-gold)',
        marginBottom: '0.75rem'
      }}>
        ERROR 404
      </span>

      <h1 style={{
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 700,
        margin: '0 0 0.75rem',
        letterSpacing: '-0.025em',
        color: 'var(--text-main)'
      }}>
        Page not found
      </h1>

      <p style={{
        fontSize: '1rem',
        color: 'var(--text-secondary)',
        maxWidth: '420px',
        margin: '0 0 2rem',
        lineHeight: 1.6
      }}>
        The page you're looking for doesn't exist, has been moved, or is currently unavailable.
      </p>

      <Link to="/" style={{ textDecoration: 'none' }}>
        <Button variant="primary">
          <ArrowLeft size={16} /> Back to MERGE
        </Button>
      </Link>
    </div>
  );
};

export default NotFound;
