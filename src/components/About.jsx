// src/components/About.jsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { personalInfo, education } from '../data/resumeData';

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem', alignItems: 'center' }}>

          {/* Left - text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="section-label">About Me</div>
              <h2 className="section-title">
                Crafting <span>Digital</span><br />Experiences
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
                I'm a passionate software developer with a Master's degree from Dalhousie University, 
                Halifax. I specialize in building scalable, cloud-native applications using modern 
                tech stacks.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '2rem' }}>
                With experience across full-stack development, cloud architecture (AWS/GCP/Azure), 
                and agile methodologies, I thrive in environments where innovation meets engineering excellence.
              </p>

              {/* Info grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                {[
                  { label: 'Location', value: 'Halifax, NS, Canada' },
                  { label: 'Email', value: 'tirth1412patel@gmail.com' },
                  { label: 'Degree', value: "Master's — Dalhousie" },
                  { label: 'AWS', value: 'Certified Cloud Practitioner' },
                ].map((item) => (
                  <div key={item.label}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px' }}>{item.label}</div>
                    <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <motion.a
                href="mailto:tirth1412patel@gmail.com"
                className="btn-primary"
                style={{ display: 'inline-flex', textDecoration: 'none' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Let's Connect →
              </motion.a>
            </motion.div>
          </div>

          {/* Right - Education cards */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '1.5rem' }}>Education</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {education.map((edu, i) => (
                  <motion.div
                    key={edu.degree}
                    className="glass-card"
                    style={{ padding: '1.5rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.15 }}
                    whileHover={{ y: -4 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', maxWidth: '70%' }}>{edu.degree}</div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent-cyan)', background: 'rgba(0,245,212,0.08)', padding: '3px 10px', borderRadius: '100px', border: '1px solid rgba(0,245,212,0.2)', whiteSpace: 'nowrap' }}>GPA {edu.gpa}</span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 500, marginBottom: '4px' }}>{edu.school}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>{edu.period} · {edu.location}</div>
                  </motion.div>
                ))}
              </div>

              {/* Certification */}
              <motion.div
                className="glass-card"
                style={{
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, rgba(245,158,11,0.06), rgba(245,158,11,0.02))',
                  borderColor: 'rgba(245,158,11,0.2)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 }}
                whileHover={{ y: -4 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ fontSize: '2rem' }}>☁️</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>AWS Certified Cloud Practitioner</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#f59e0b' }}>Amazon Web Services · March 2023</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
