import rafiPhoto from '../../assets/rafi-hero.jpg';
import './ContactMe.css';

const contactDetails = [
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    value: 'linkedin.com/in/rafimahammad786',
    href: 'https://www.linkedin.com/in/rafimahammad786/?trk=public-profile-join-page',
    actionText: 'Connect',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 0 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74V9.89H5.06v8.61h2.8z" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub Link',
    value: 'github.com/mdrafi-git-hub',
    href: 'https://github.com/mdrafi-git-hub',
    actionText: 'View Code',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email ID',
    value: 'rafimohammd055@gmail.com',
    href: 'mailto:rafimohammd055@gmail.com',
    actionText: 'Send Mail',
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    id: 'mobile',
    label: 'Mobile Number',
    value: '+91 9492919173',
    href: 'tel:+919492919173',
    actionText: 'Call Now',
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Chat',
    value: '+91 9492919173',
    href: 'https://wa.me/919492919173?text=Hi%20Rafi,%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect!',
    actionText: 'WhatsApp',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
];

function ContactMe() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Mahammad_Rafi_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="contact" className="contactme-section">
      <div className="contactme-slide-card">
        {/* Top Wireframe Grid (matching presentation slide aesthetic) */}
        <div className="contactme-grid-box" aria-hidden="true">
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
        </div>

        {/* Top Header Row */}
        <div className="contactme-top-row">
          <div className="contactme-header-left">
            <h2 className="contactme-title">CONTACT ME</h2>
            <div className="contact-status-pill">
              <span className="live-status-dot"></span>
              <span>Available for New Projects</span>
            </div>
          </div>
        </div>

        {/* Subheader Row */}
        <div className="contactme-sub-row">
          <div className="contactme-badge">
            Get In Touch
          </div>

          <div className="color-indicators" aria-hidden="true">
            <span className="pill-dot pill-sky"></span>
            <span className="pill-dot pill-blue"></span>
            <span className="pill-dot pill-navy"></span>
          </div>
        </div>

        {/* Balanced Structured Split Layout: Left Profile | Right Channels Panel */}
        <div className="contact-split-container">
          {/* Left Column: Profile Card + 2-Line About Me */}
          <div className="contact-profile-card">
            <div className="profile-image-wrapper">
              <img
                src={rafiPhoto}
                alt="Rafi Mahammad"
                className="profile-logo-img"
              />
              <span className="profile-active-pulse" title="Available now"></span>
            </div>

            <h3 className="profile-name">Mahammad Rafi</h3>
            <p className="profile-tagline">Senior Digital Marketer &amp; Frontend Developer</p>

            {/* Exactly two lines telling about him from resume */}
            <div className="profile-bio-twolines">
              <p className="bio-line">Senior Digital Marketer with 4+ years scaling Google Ads, Meta Ads &amp; LinkedIn Ads.</p>
              <p className="bio-line">Expert in full-funnel analytics (GA4, GTM, CAPI, AppsFlyer) and high-converting React pages.</p>
            </div>

            <button
              type="button"
              className="btn-profile-resume"
              onClick={handleDownloadResume}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download Resume</span>
            </button>
          </div>

          {/* Right Column: Structured Channels Panel (Eliminates empty top space) */}
          <div className="contact-channels-panel">

            {/* The 5 Contact Details Cards */}
            <div className="contact-details-list">
              {contactDetails.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`contact-detail-card item-${item.id}`}
                >
                  <div className="detail-icon-box">
                    {item.icon}
                  </div>

                  <div className="detail-text-box">
                    <span className="detail-label">{item.label}</span>
                    <span className="detail-value">{item.value}</span>
                  </div>

                  <div className="detail-action-pill">
                    <span>{item.actionText}</span>
                    <span className="arrow-icon">→</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactMe;
