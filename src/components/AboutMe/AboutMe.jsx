import rafiHero from '../../assets/rafi-hero.jpg';
import './AboutMe.css';

function AboutMe() {
  return (
    <section id="about" className="home-hero-section">
      <div className="hero-slide-card">
        {/* Decorative Grid and Background Doodles (matching reference photo) */}
        <div className="bg-grid-box" aria-hidden="true">
          <div className="grid-line"></div>
          <div className="grid-line"></div>
          <div className="grid-line"></div>
          <div className="grid-line"></div>
          <div className="grid-line"></div>
        </div>

        {/* Squiggle and Starburst Doodles */}
        <svg className="doodle-starburst" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M50 10V90M10 50H90M22 22L78 78M22 78L78 22" stroke="#bae6fd" strokeWidth="8" strokeLinecap="round" />
        </svg>

        <svg className="doodle-squiggle" viewBox="0 0 160 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M10 40C30 10 50 70 80 40C110 10 130 70 150 40" stroke="#bae6fd" strokeWidth="8" strokeLinecap="round" />
        </svg>

        {/* Top Header Row of the Hero Card */}
        <div className="hero-top-row">
          <div className="hero-brand">
            <div className="brand-text">
              <span className="brand-title">RAFI</span>
              <span className="brand-sub">MAHAMMAD</span>
            </div>
          </div>

          <div className="hero-experience-badge">
            <span className="exp-star">⭐</span>
            <span>4+ Years Experience in Paid Marketing</span>
          </div>
        </div>

        {/* Main Body: Monumental Title + Presentation Card */}
        <div className="hero-main-content">
          {/* Big Bold Headline */}
          <div className="hero-headline-column">
            <div className="hero-intro-tag">
              <span className="name-highlight">Mahammad Rafi</span>
              <span className="tag-separator">•</span>
              <span className="role-highlight">Senior Digital Marketer</span>
            </div>

            <h1 className="hero-monumental-title">
              <span>DIGITAL</span>
              <span>MARKETING</span>
              <span className="title-accent">PORTFOLIO</span>
            </h1>

            <p className="hero-subtitle-expert">
              Senior Digital Marketer | Performance Marketing, Web Analytics &amp; Frontend Development
            </p>

            <p className="hero-summary">
              Senior Digital Marketing Executive with 4+ years of experience across Google Ads, Meta Ads, and LinkedIn Ads. Skilled in full-funnel attribution (GA4, GTM, CAPI, AppsFlyer SKAN, Looker Studio) with a technical edge in React.js and Tailwind CSS for high-converting landing pages that maximize ROAS and lead quality.
            </p>

            <div className="hero-cta-group">
              <a href="#project-results" className="btn-hero-primary">
                View Campaign Results
              </a>
              <a
                href="/resume.pdf"
                download="Mahammad_Rafi_Resume.pdf"
                className="btn-hero-secondary"
              >
                Download Resume (PDF)
              </a>
            </div>
          </div>

          {/* Right Presentation Workstation Card */}
          <div className="presentation-card-wrapper">
            {/* Binder Tabs Protruding from Left Edge */}
            <div className="binder-tabs" aria-hidden="true">
              <span className="tab tab-sky"></span>
              <span className="tab tab-blue"></span>
            </div>

            <div className="presentation-inner-card">
              {/* Card Header */}
              <div className="presentation-card-header">
                <a href="#what-i-do" className="my-career-pill">
                  MY CAREER
                </a>
              </div>

              {/* Workstation Visual Graphic */}
              <div className="presentation-image-box">
                <img
                  src={rafiHero}
                  alt="RAFI MAHAMMAD - Digital & Performance Marketing Expert at laptop"
                  className="presentation-img"
                />
              </div>

              {/* Card Footer */}
              <div className="presentation-card-footer">
                <div className="color-indicators">
                  <span className="pill-dot pill-sky"></span>
                  <span className="pill-dot pill-blue"></span>
                  <span className="pill-dot pill-navy"></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
