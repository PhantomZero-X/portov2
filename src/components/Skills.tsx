import { useEffect, useRef } from 'react';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Next.js', level: 88 },
      { name: 'Vue.js', level: 75 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'GSAP', level: 80 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express', level: 85 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'MongoDB', level: 78 },
      { name: 'GraphQL', level: 75 },
      { name: 'REST API', level: 90 },
    ],
  },
  {
    title: 'Tools & Lainnya',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Docker', level: 70 },
      { name: 'AWS', level: 65 },
      { name: 'Figma', level: 75 },
      { name: 'Vite', level: 88 },
      { name: 'CI/CD', level: 72 },
    ],
  },
];

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Animate progress bars
            const progressBars = entry.target.querySelectorAll('.progress-bar');
            progressBars.forEach((bar) => {
              const width = bar.getAttribute('data-width');
              if (width) {
                (bar as HTMLElement).style.width = width + '%';
              }
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="reveal stagger-1 badge" style={{ opacity: 0, marginBottom: '1rem' }}>
            Keahlian
          </span>
          <h2 className="reveal stagger-2" style={{ opacity: 0, marginBottom: '1rem' }}>
            Teknologi yang saya <span className="gradient-text">kuasai</span>
          </h2>
          <p className="reveal stagger-3" style={{ opacity: 0, maxWidth: '600px', margin: '0 auto' }}>
            Selalu belajar dan beradaptasi dengan teknologi baru untuk memberikan solusi terbaik.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
        }}>
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`reveal stagger-${(catIndex % 3) + 1}`}
              style={{ opacity: 0 }}
            >
              <div className="card" style={{ height: '100%' }}>
                <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                  {category.title}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '0.5rem',
                      }}>
                        <span style={{
                          fontSize: '0.875rem',
                          fontWeight: 500,
                          color: 'var(--text-primary)',
                        }}>
                          {skill.name}
                        </span>
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                        }}>
                          {skill.level}%
                        </span>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '6px',
                        background: 'var(--bg-primary)',
                        borderRadius: '3px',
                        overflow: 'hidden',
                      }}>
                        <div
                          className="progress-bar"
                          data-width={skill.level}
                          style={{
                            height: '100%',
                            background: 'linear-gradient(90deg, var(--accent), var(--gradient-end))',
                            borderRadius: '3px',
                            width: '0%',
                            transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
