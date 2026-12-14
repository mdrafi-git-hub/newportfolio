import './WhatIDo.css';

const services = [
  {
    id: '01',
    title: 'Search Engine Optimization (SEO)',
  },
  {
    id: '02',
    title: 'Social Media Marketing',
  },
  {
    id: '03',
    title: 'Pay-Per-Click (PPC) Campaigns',
  },
  {
    id: '04',
    title: 'WordPress Designing',
  },
  {
    id: '05',
    title: 'Frontend Development',
  },
  {
    id: '06',
    title: 'Data Analytics & Reporting',
  },
];

function WhatIDo() {
  return (
    <section id="what-i-do" className="whatido-section">
      <div className="whatido-slide-card">
        {/* Top Wireframe Grid in center-top (matching reference photo) */}
        <div className="whatido-grid-box" aria-hidden="true">
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
        </div>

        {/* Top Header Row */}
        <div className="whatido-top-row">
          <div className="whatido-header-left">
            <h2 className="whatido-title">WHAT I DO</h2>
            <a href="#project-results" className="arrow-circle-btn" aria-label="Explore Projects">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

        {/* Subheader Row: "Our Services" pill + Color indicators */}
        <div className="whatido-sub-row">
          {/* <div className="services-badge">
            Our Services
          </div> */}

          <div className="color-indicators" aria-hidden="true">
            <span className="pill-dot pill-sky"></span>
            <span className="pill-dot pill-blue"></span>
            <span className="pill-dot pill-navy"></span>
          </div>
        </div>

        {/* Services Dumbbell / Capsule Pills Grid (6 Items) */}
        <div className="services-list-grid">
          {services.map((item) => (
            <div key={item.id} className="service-capsule-item">
              {/* Left Numbered Circle */}
              <div className="capsule-number-badge">
                <span className="number-text">{item.id}</span>
              </div>
              
              {/* Connecting Bridge Neck */}
              <div className="capsule-neck"></div>

              {/* Main Pill Content Body */}
              <div className="capsule-body">
                <span className="service-title-text">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;
