// src/components/Experience.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { experience } from '../data/resumeData';

function ExperienceCard({ job, index, inView }) {
  const isLeft = index % 2 === 0;

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 60px 1fr',
      alignItems: 'start',
      gap: '0',
      marginBottom: '3rem',
      position: 'relative',
    }}>
      {/* Left side */}
      <div style={{ padding: '0 2rem 0 0', textAlign: 'right' }}>
        {isLeft ? (
          <motion.div
            className="glass-card"
            style={{ padding: '1.75rem', textAlign: 'left' }}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -4, borderColor: 'rgba(0,245,212,0.25)' }}
          >
            <CardContent job={job} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.2 + 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', paddingTop: '1rem' }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>{job.period}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', background: 'rgba(0,245,212,0.08)', padding: '3px 10px', borderRadius: '100px', border: '1px solid rgba(0,245,212,0.15)' }}>{job.type}</span>
          </motion.div>
        )}
      </div>

      {/* Center line & dot */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.2 + 0.1, type: 'spring' }}
          style={{
            width: 16, height: 16,
            borderRadius: '50%',
            background: 'var(--accent-cyan)',
            boxShadow: 'var(--glow-cyan)',
            marginTop: '1.5rem',
            flexShrink: 0,
            position: 'relative',
            zIndex: 2,
          }}
        />
      </div>

      {/* Right side */}
      <div style={{ padding: '0 0 0 2rem' }}>
        {!isLeft ? (
          <motion.div
            className="glass-card"
            style={{ padding: '1.75rem' }}
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover={{ y: -4, borderColor: 'rgba(0,245,212,0.25)' }}
          >
            <CardContent job={job} />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.2 + 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '1rem' }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent-cyan)' }}>{job.period}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', background: 'rgba(0,245,212,0.08)', padding: '3px 10px', borderRadius: '100px', border: '1px solid rgba(0,245,212,0.15)', display: 'inline-block', width: 'fit-content' }}>{job.type}</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function CardContent({ job }) {
  return (
    <>
      <div style={{ marginBottom: '0.75rem' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px', letterSpacing: '0.03em' }}>{job.title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.88rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>{job.company}</span>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--text-muted)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>{job.location}</span>
        </div>
      </div>
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
        {job.achievements.map((a, i) => (
          <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <span style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }}>▹</span>
            <span>{a}</span>
          </li>
        ))}
      </ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {job.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
      </div>
    </>
  );
}

// Mobile card (stacked layout)
function MobileCard({ job, index, inView }) {
  return (
    <motion.div
      className="glass-card"
      style={{ padding: '1.5rem', position: 'relative', paddingLeft: '2rem' }}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -4 }}
    >
      <div style={{
        position: 'absolute', left: '0', top: '0', bottom: '0',
        width: '3px',
        background: 'linear-gradient(180deg, var(--accent-cyan), var(--accent-purple))',
        borderRadius: '0 0 0 var(--radius-lg)',
      }} />
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>{job.period}</div>
      <CardContent job={job} />
    </motion.div>
  );
}

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [isMobile, setIsMobile] = typeof window !== 'undefined' ? [window.innerWidth < 768, () => {}] : [false, () => {}];

  return (
    <section id="experience" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '4rem' }}
        >
          <div className="section-label">Career</div>
          <h2 className="section-title">Professional <span>Experience</span></h2>
        </motion.div>

        {/* Desktop timeline */}
        <div className="timeline-desktop" style={{ position: 'relative' }}>
          {/* Center line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '1px',
              background: 'linear-gradient(180deg, var(--accent-cyan), var(--accent-purple), transparent)',
              transform: 'translateX(-50%)',
              transformOrigin: 'top',
            }}
          />
          {experience.map((job, i) => (
            <ExperienceCard key={job.id} job={job} index={i} inView={inView} />
          ))}
        </div>

        {/* Mobile stacked */}
        <div className="timeline-mobile" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {experience.map((job, i) => (
            <MobileCard key={job.id} job={job} index={i} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`
        .timeline-desktop { display: block; }
        .timeline-mobile { display: none; }
        @media (max-width: 768px) {
          .timeline-desktop { display: none; }
          .timeline-mobile { display: flex; }
        }
      `}</style>
    </section>
  );
}
