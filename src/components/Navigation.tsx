import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificate', href: '#certificate' },
  { name: 'Resume', href: '#resume' },
];

export function Navigation() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillLoaded, setPillLoaded] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  // Initial load animation
  useEffect(() => {
    const timer = setTimeout(() => setPillLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Set initial indicator position on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      if (pillRef.current && indicatorRef.current) {
        const buttons = pillRef.current.querySelectorAll('.pill-nav-item');
        const firstButton = buttons[0] as HTMLElement;
        if (firstButton) {
          indicatorRef.current.style.width = `${firstButton.offsetWidth}px`;
          indicatorRef.current.style.transform = `translateX(${firstButton.offsetLeft}px)`;
        }
      }
    }, 350);
    return () => clearTimeout(timer);
  }, []);

  // Update indicator position when active/hover changes
  useEffect(() => {
    if (pillRef.current && indicatorRef.current) {
      const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
      const buttons = pillRef.current.querySelectorAll('.pill-nav-item');
      const targetButton = buttons[targetIndex] as HTMLElement;
      
      if (targetButton) {
        indicatorRef.current.style.width = `${targetButton.offsetWidth}px`;
        indicatorRef.current.style.transform = `translateX(${targetButton.offsetLeft}px)`;
      }
    }
  }, [activeIndex, hoveredIndex]);

  const handleNavClick = (index: number, href: string) => {
    setActiveIndex(index);
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: '1.5rem',
          left: '50%',
          transform: `translateX(-50%) translateY(${pillLoaded ? 0 : -20}px)`,
          zIndex: 100,
          opacity: pillLoaded ? 1 : 0,
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          ref={pillRef}
          style={{
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            padding: '0.5rem',
            background: 'rgba(22, 22, 22, 0.85)',
            backdropFilter: 'blur(24px)',
            borderRadius: '9999px',
            border: '1px solid rgba(99, 102, 241, 0.15)',
            boxShadow: `
              0 10px 40px -10px rgba(0, 0, 0, 0.6),
              0 0 0 1px rgba(255, 255, 255, 0.03) inset,
              0 0 30px -5px rgba(99, 102, 241, 0.08)
            `,
          }}
        >
          {/* Sliding indicator with glow */}
          <div
            ref={indicatorRef}
            style={{
              position: 'absolute',
              top: '0.5rem',
              left: '0',
              height: 'calc(100% - 1rem)',
              background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(139, 92, 246, 0.25))',
              borderRadius: '9999px',
              transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
            }}
          />
          
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(index, link.href);
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="pill-nav-item"
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '0.75rem 1.5rem',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: hoveredIndex === index || activeIndex === index 
                  ? '#fff' 
                  : 'var(--text-secondary)',
                textDecoration: 'none',
                borderRadius: '9999px',
                transition: 'color 0.25s ease',
                whiteSpace: 'nowrap',
                userSelect: 'none',
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          zIndex: 100,
          display: 'none',
        }}
        className="mobile-nav-container"
      >
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent), var(--accent-dark))',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 32px -8px rgba(99, 102, 241, 0.6)',
            transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 12px 40px -8px rgba(99, 102, 241, 0.7)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 8px 32px -8px rgba(99, 102, 241, 0.6)';
          }}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {mobileMenuOpen && (
          <div
            style={{
              position: 'absolute',
              bottom: '4.5rem',
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              animation: 'slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
          >
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(index, link.href);
                }}
                style={{
                  padding: '0.875rem 1.75rem',
                  background: activeIndex === index 
                    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.3))'
                    : 'rgba(22, 22, 22, 0.95)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: '9999px',
                  border: `1px solid ${activeIndex === index ? 'rgba(99, 102, 241, 0.4)' : 'rgba(99, 102, 241, 0.2)'}`,
                  color: activeIndex === index ? '#fff' : 'var(--text-secondary)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                  boxShadow: activeIndex === index 
                    ? '0 4px 20px rgba(99, 102, 241, 0.3)' 
                    : '0 4px 20px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.2s ease',
                }}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 768px) {
          .mobile-nav-container {
            display: block !important;
          }
          nav {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
