import { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Platform e-commerce lengkap dengan fitur keranjang, pembayaran, dan dashboard admin. Dibangun dengan React dan Node.js.',
    image: null,
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Task Management App',
    description: 'Aplikasi manajemen tugas dengan fitur kolaborasi tim, reminder, dan integrasi kalender.',
    image: null,
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Portfolio Website',
    description: 'Website portfolio responsif dengan animasi smooth dan optimasi SEO terbaik.',
    image: null,
    tags: ['React', 'GSAP', 'Tailwind CSS', 'Vite'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Weather Dashboard',
    description: 'Dashboard cuaca real-time dengan visualisasi data dan prediksi 7 hari ke depan.',
    image: null,
    tags: ['Vue.js', 'D3.js', 'OpenWeather API'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Blog Platform',
    description: 'Platform blog dengan CMS custom, komentar, dan sistem like.',
    image: null,
    tags: ['Next.js', 'Sanity CMS', 'Vercel'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Chat Application',
    description: 'Aplikasi chat real-time dengan WebSocket dan fitur group chat.',
    image: null,
    tags: ['React', 'Socket.io', 'Express', 'Redis'],
    demoUrl: '#',
    githubUrl: '#',
  },
];

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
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
    <section ref={sectionRef} id="projects" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="reveal stagger-1 badge" style={{ opacity: 0, marginBottom: '1rem' }}>
            Proyek Terbaru
          </span>
          <h2 className="reveal stagger-2" style={{ opacity: 0, marginBottom: '1rem' }}>
            Beberapa <span className="gradient-text">karya terbaik</span> saya
          </h2>
          <p className="reveal stagger-3" style={{ opacity: 0, maxWidth: '600px', margin: '0 auto' }}>
            Setiap proyek adalah kesempatan untuk belajar dan menciptakan solusi yang berdampak.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`reveal stagger-${(index % 6) + 1}`}
              style={{ opacity: 0 }}
            >
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {/* Project Image Placeholder */}
                <div style={{
                  width: '100%',
                  aspectRatio: '16/9',
                  background: 'linear-gradient(135deg, var(--accent), var(--gradient-end))',
                  borderRadius: '0.75rem',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: 'white',
                }}>
                  {project.title.charAt(0)}
                </div>

                <h3 style={{ marginBottom: '0.75rem' }}>{project.title}</h3>
                <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>
                  {project.description}
                </p>

                {/* Tags */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginBottom: '1.5rem',
                }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: '0.75rem',
                        padding: '0.25rem 0.75rem',
                        background: 'var(--bg-secondary)',
                        borderRadius: '9999px',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a
                    href={project.demoUrl}
                    className="btn btn-primary"
                    style={{ flex: 1, padding: '0.625rem 1rem', fontSize: '0.75rem' }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="btn btn-secondary"
                    style={{ padding: '0.625rem', fontSize: '0.75rem' }}
                    aria-label="View source code"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
