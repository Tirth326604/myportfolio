// src/components/Skills.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../data/resumeData';

const categoryIcons = {
  'Programming Languages': '{ }',
  'Frameworks': '⚡',
  'Databases': '🗄',
  'Cloud & DevOps': '☁',
  'Tools': '🔧',
  'Concepts': '💡',
};

const categoryColors = {
  'Programming Languages': '#00f5d4',
  'Frameworks': '#7c3aed',
  'Databases': '#10b981',
  'Cloud & DevOps': '#f59e0b',
  'Tools': '#ef4444',
  'Concepts': '#3b82f6',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  const categories = ['All', ...Object.keys(skills)];

  const displaySkills = activeCategory === 'All'
    ? Object.entries(skills)
    : [[activeCategory, skills[activeCategory]]];

  return (
    <section id="skills" ref={ref} style={{ background: 'rgba(13,13,20,0.4)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Technical Arsenal</div>
          <h2 className="section-title">
            Skills & <span>Technologies</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
            A curated stack of tools and technologies I use to build exceptional software.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            justifyContent: 'center',
            marginBottom: '3rem',
          }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '8px 18px',
                borderRadius: '100px',
                border: `1px solid ${activeCategory === cat ? (categoryColors[cat] || 'var(--accent-cyan)') : 'var(--border-glass)'}`,
                background: activeCategory === cat ? `${(categoryColors[cat] || 'var(--accent-cyan)')}18` : 'transparent',
                color: activeCategory === cat ? (categoryColors[cat] || 'var(--accent-cyan)') : 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              {cat === 'All' ? 'All Skills' : cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {displaySkills.map(([category, items], catIdx) => {
              const color = categoryColors[category] || 'var(--accent-cyan)';
              return (
                <motion.div
                  key={category}
                  className="glass-card"
                  style={{ padding: '1.5rem', borderColor: `${color}18` }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: catIdx * 0.08 }}
                  whileHover={{ y: -4, borderColor: `${color}40` }}
                >
                  {/* Category header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      width: 32, height: 32,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: `${color}15`,
                      borderRadius: '8px',
                      border: `1px solid ${color}30`,
                    }}>{categoryIcons[category]}</span>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}>{category}</span>
                  </div>

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {items.map((skill, i) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: catIdx * 0.08 + i * 0.04 }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          padding: '4px 12px',
                          background: `${color}0a`,
                          border: `1px solid ${color}25`,
                          borderRadius: '100px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          color: color,
                          transition: 'all 0.2s ease',
                          cursor: 'default',
                        }}
                        whileHover={{
                          background: `${color}20`,
                          borderColor: `${color}60`,
                          boxShadow: `0 0 12px ${color}25`,
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Bottom skill count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {Object.values(skills).flat().length}+ technologies across {Object.keys(skills).length} categories
          </span>
        </motion.div>
      </div>
    </section>
  );
}
