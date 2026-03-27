import { useEffect, useRef, useState } from 'react';

const roles = ['Web Developer', 'Cybersecurity', 'Fullstack Developer', 'Mobile Developer'];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const elements = heroRef.current?.querySelectorAll('.hero-animate');
    elements?.forEach((el, index) => {
      setTimeout(() => {
        (el as HTMLElement).style.opacity = '1';
        (el as HTMLElement).style.transform = 'translateY(0)';
      }, index * 150);
    });
  }, []);

  // Typing animation effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          // Finished typing, wait then start deleting
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        // Deleting
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          gap: '0.75rem',
          maxWidth: '600px',
        }}>
          <p className="hero-animate" style={{ 
            fontSize: '1rem', 
            color: 'var(--text-secondary)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s ease-out',
          }}>
            Hi, Folks welcome
          </p>

          <h1 className="hero-animate" style={{ 
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            margin: '0.5rem 0',
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s ease-out',
          }}>
            <span className="gradient-text">Muhammad Radifa</span>
          </h1>

          <h2 className="hero-animate" style={{ 
            fontSize: '1.25rem',
            fontWeight: 400,
            color: 'var(--text-secondary)',
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s ease-out',
            minHeight: '1.5rem',
          }}>
            I'm{' '}
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
              {displayText}
            </span>
            <span style={{
              display: 'inline-block',
              width: '2px',
              height: '1.2em',
              background: 'var(--accent)',
              marginLeft: '2px',
              animation: 'blink 0.8s infinite',
              verticalAlign: 'middle',
            }} />
          </h2>

          <div className="hero-animate" style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(90deg, var(--accent), var(--gradient-end))',
            borderRadius: '2px',
            margin: '0.5rem 0 1rem 0',
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s ease-out',
          }} />

          <p className="hero-animate" style={{
            maxWidth: '480px',
            fontSize: '0.95rem',
            lineHeight: '1.7',
            color: 'var(--text-muted)',
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s ease-out',
          }}>
            I am a Fullstack Developer from Indonesia with strong understanding of programming languages and experience in Mobile & Web Development projects.
          </p>
        </div>
      </div>
      <style>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </section>
  );
}
