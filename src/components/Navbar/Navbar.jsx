import { useState, useEffect } from 'react';
import './Navbar.css';

const navItems = [
  { label: 'About me', href: '#about' },
  { label: 'What I Do', href: '#what-i-do' },
  { label: 'Skills & Tools', href: '#skills-tools' },
  { label: 'Project Results', href: '#project-results' },
  { label: 'Contact me', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <a href="#about" className="navbar-logo">
          <div className="logo-text">
            <span className="logo-title">RAFI</span>
            <span className="logo-sub">MAHAMMAD</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            {navItems.map((item) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              const isContact = sectionId === 'contact';

              return (
                <li key={item.href} className="nav-item">
                  <a
                    href={item.href}
                    className={`nav-link ${isActive ? 'active' : ''} ${isContact ? 'nav-cta-link' : ''}`}
                    onClick={handleNavClick}
                  >
                    {item.label}
                    {isActive && !isContact && <span className="active-dot" />}
                  </a>
                </li>
              );
            })}
            <li className="nav-item">
              <a
                href="/resume.pdf"
                download="Mahammad_Rafi_Resume.pdf"
                className="nav-resume-btn"
                onClick={handleNavClick}
                title="Download Mahammad Rafi's Resume (PDF)"
              >
                <span>Resume</span>
                <span className="arrow-down">↓</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          className={`navbar-hamburger ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          type="button"
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
