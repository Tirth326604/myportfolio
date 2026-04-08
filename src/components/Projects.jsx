// src/components/Projects.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { projects } from '../data/resumeData';

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? `linear-gradient(135deg, ${project.color}08, rgba(13,13,20,0.9))`
          : 'var(--bg-glass)',
        border: `1px solid ${hovered ? project.color + '40' : 'var(--border-glass)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 60px ${project.color}15` : 'none',
        position: 'relative',
        overflow: 'hidden',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '1.8rem' }}>{project.emoji}</span>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.95rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '0.03em',
          }}>{project.name}</h3>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            style={{
              width: 32, height: 32,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border-glass)',
              borderRadius: '8px',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              fontSize: '0.8rem',
              transition: 'all 0.2s ease',
            }}
            onClick={e => e.stopPropagation()}
          >
            ⌨
          </motion.a>
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            style={{
              width: 32, height: 32,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `${project.color}15`,
              border: `1px solid ${project.color}30`,
              borderRadius: '8px',
              color: project.color,
              textDecoration: 'none',
              fontSize: '0.8rem',
              transition: 'all 0.2s ease',
            }}
            onClick={e => e.stopPropagation()}
          >
            ↗
          </motion.a>
        </div>
      </div>

      {/* Description */}
      <p style={{
        fontSize: '0.85rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.7,
        marginBottom: '1.25rem',
      }}>{project.description}</p>

      {/* Highlights */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '1.25rem' }}>
        {project.highlights.map((h, i) => (
          <div key={i} style={{ display: 'flex', gap: '8px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span style={{ color: project.color, flexShrink: 0 }}>▹</span>
            <span>{h}</span>
          </div>
        ))}
      </div>

      {/* Tech stack */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {project.tech.map(t => (
          <span
            key={t}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px 10px',
              background: `${project.color}0a`,
              border: `1px solid ${project.color}25`,
              borderRadius: '100px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: project.color,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });
  const [filter, setFilter] = useState('All');

  const techFilters = ['All', 'React.js', 'AWS', 'Python', 'Java', 'Node.js'];

  const filtered = filter === 'All'
    ? projects
    : projects.filter(p => p.tech.some(t => t.toLowerCase().includes(filter.toLowerCase())));

  return (
    <section id="projects" ref={ref} style={{ background: 'rgba(13,13,20,0.3)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="section-label">Portfolio</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Featured <span>Projects</span></h2>

            {/* Filter */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {techFilters.map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: '6px 16px',
                    borderRadius: '100px',
                    border: `1px solid ${filter === f ? 'var(--accent-cyan)' : 'var(--border-glass)'}`,
                    background: filter === f ? 'rgba(0,245,212,0.1)' : 'transparent',
                    color: filter === f ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} inView={inView} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
          >
            No projects found for "{filter}"
          </motion.div>
        )}
      </div>
    </section>
  );
}
