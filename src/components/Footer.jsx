// src/components/Footer.jsx
import { motion } from 'framer-motion';
import { personalInfo } from '../data/resumeData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid var(--border-glass)',
      padding: '2rem',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
        width: 300, height: 1,
        background: 'linear-gradient(90deg, transparent, var(--accent-cyan), transparent)',
      }} />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}
      >
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
          © {year} <span style={{ color: 'var(--accent-cyan)' }}>TIRTH K PATEL</span> · ALL RIGHTS RESERVED
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          Built with React · Hosted on AWS S3 + CloudFront
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
          {[
            { label: 'GitHub', href: personalInfo.github },
            { label: 'LinkedIn', href: personalInfo.linkedin },
            { label: 'Email', href: `mailto:${personalInfo.email}` },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent-cyan)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
