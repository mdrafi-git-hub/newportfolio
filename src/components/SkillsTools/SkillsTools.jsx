import './SkillsTools.css';

const skillsList = [
  // Row 1 (5 items): Paid Media & Analytics
  { id: 1, name: 'Google Ads', col: 1 },
  { id: 2, name: 'Meta Ads', col: 2 },
  { id: 3, name: 'LinkedIn Ads', col: 3 },
  { id: 4, name: 'Google Analytics 4', col: 4 },
  { id: 5, name: 'Google Tag Manager', col: 5 },

  // Row 2 (5 items): Tracking, Attribution & Reporting
  { id: 6, name: 'Meta CAPI & Pixel', col: 1 },
  { id: 7, name: 'AppsFlyer & SKAN', col: 2 },
  { id: 8, name: 'Looker Studio', col: 3 },
  { id: 9, name: 'Microsoft Clarity', col: 4 },
  { id: 10, name: 'Pabbly Connect', col: 5 },

  // Row 3 (5 items): Frontend & CRO
  { id: 11, name: 'HTML5 & CSS3', col: 1 },
  { id: 12, name: 'JavaScript (ES6+)', col: 2 },
  { id: 13, name: 'React.js', col: 3 },
  { id: 14, name: 'Tailwind CSS', col: 4 },
  { id: 15, name: 'WordPress & CRO', col: 5 },
];

function SkillsTools() {
  return (
    <section id="skills-tools" className="skillstools-section">
      <div className="skillstools-slide-card">
        {/* Top Wireframe Grid in center-top */}
        <div className="skillstools-grid-box" aria-hidden="true">
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
        </div>

        {/* Top Header Row */}
        <div className="skillstools-top-row">
          <div className="skillstools-header-left">
            <h2 className="skillstools-title">SKILLS &amp; TOOLS</h2>
          </div>
        </div>

        {/* Subheader Row */}
        <div className="skillstools-sub-row">
          <div className="skills-badge-label">
            Technical Stack
          </div>

          <div className="color-indicators" aria-hidden="true">
            <span className="pill-dot pill-sky"></span>
            <span className="pill-dot pill-blue"></span>
            <span className="pill-dot pill-navy"></span>
          </div>
        </div>

        {/* Tabbed Side-Bar Cards Grid (Matching Reference Photo) */}
        <div className="side-tab-cards-container">
          {skillsList.map((skill) => (
            <div
              key={skill.name}
              className={`side-tab-card col-accent-${skill.col}`}
            >
              <span className="side-bar left-bar" aria-hidden="true"></span>
              <div className="card-content-inner">
                <span className="skill-card-text">{skill.name}</span>
              </div>
              <span className="side-bar right-bar" aria-hidden="true"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsTools;
