import { useEffect, useRef } from 'react';
import { Code2, Palette, Zap, Globe } from 'lucide-react';

const features = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Menulis kode yang bersih, terstruktur, dan mudah dipelihara dengan mengikuti best practices.',
  },
  {
    icon: Palette,
    title: 'Modern Design',
    description: 'Mendesain antarmuka yang modern, estetis, dan sesuai dengan tren UI/UX terkini.',
  },
  {
    icon: Zap,
    title: 'High Performance',
    description: 'Mengoptimalkan performa aplikasi untuk loading cepat dan pengalaman pengguna yang mulus.',
  },
  {
    icon: Globe,
    title: 'SEO Optimized',
    description: 'Memastikan website memiliki struktur SEO yang baik untuk visibilitas mesin pencari.',
  },
];

export function About() {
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
    <section ref={sectionRef} id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Image side */}
          <div className="reveal" style={{ opacity: 0 }}>
            <div style={{
              position: 'relative',
              borderRadius: '1rem',
              overflow: 'hidden',
              aspectRatio: '1',
              maxWidth: '400px',
              margin: '0 auto',
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, var(--accent), var(--gradient-end))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                fontWeight: 700,
                color: 'white',
              }}>
                D
              </div>
              {/* Decorative elements */}
              <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: 'var(--accent)',
                borderRadius: '1rem',
                opacity: 0.3,
                zIndex: -1,
              }} />
              <div style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-20px',
                width: '100px',
                height: '100px',
                border: '2px solid var(--accent)',
                borderRadius: '1rem',
                zIndex: -1,
              }} />
            </div>
          </div>

          {/* Content side */}
          <div>
            <span className="reveal stagger-1 badge" style={{ opacity: 0, marginBottom: '1rem' }}>
              Tentang Saya
            </span>
            <h2 className="reveal stagger-2" style={{ opacity: 0, marginBottom: '1.5rem' }}>
              Membangun solusi digital yang{' '}
              <span className="gradient-text">berdampak</span>
            </h2>
            <p className="reveal stagger-3" style={{ opacity: 0, marginBottom: '1rem' }}>
              Saya adalah seorang Full Stack Developer dengan passion dalam membangun aplikasi 
              web yang tidak hanya terlihat bagus, tetapi juga berfungsi dengan sangat baik. 
              Dengan pengalaman lebih dari 3 tahun, saya telah mengerjakan berbagai proyek 
              mulai dari website company profile hingga aplikasi web kompleks.
            </p>
            <p className="reveal stagger-4" style={{ opacity: 0, marginBottom: '2rem' }}>
              Saya percaya bahwa teknologi harus digunakan untuk memecahkan masalah nyata 
              dan membuat hidup orang menjadi lebih mudah. Setiap baris kode yang saya tulis 
              selalu mengutamakan kualitas, performa, dan pengalaman pengguna.
            </p>

            {/* Features grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
            }}>
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className={`reveal stagger-${index + 5}`}
                  style={{
                    opacity: 0,
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{
                    padding: '0.75rem',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '0.75rem',
                    color: 'var(--accent)',
                  }}>
                    <feature.icon size={20} />
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: '0.25rem',
                    }}>
                      {feature.title}
                    </h4>
                    <p style={{ fontSize: '0.75rem' }}>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
