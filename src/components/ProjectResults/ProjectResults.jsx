import { useState } from 'react';
import report1 from '../../assets/campaigns/google_ads_report_1.jpg';
import report2 from '../../assets/campaigns/google_ads_report_2.jpg';
import report3 from '../../assets/campaigns/google_ads_report_3.jpg';
import campaign2 from '../../assets/campaigns/google_ads_campaign_2.png';
import campaign5 from '../../assets/campaigns/google_ads_campaign_5.png';
import metaReport1 from '../../assets/campaigns/meta_ads_report_1.png';
import metaReport2 from '../../assets/campaigns/meta_ads_report_2.png';
import metaReport3 from '../../assets/campaigns/meta_ads_report_3.png';
import metaReport4 from '../../assets/campaigns/meta_ads_report_4.jpg';
import './ProjectResults.css';

const googleCampaigns = [
  {
    id: 1,
    title: 'Campaign 01: High-Conversion Search Ads (128 Conversions)',
    type: 'Responsive Search Ads',
    img: report1,
    highlights: '128 conversions at 11.43% CTR with ₹272.75 average cost per acquisition',
    badge: 'Live Console 01',
  },
  {
    id: 2,
    title: 'Campaign 02: Astrologer Consultation Leads (www.astrologer.com)',
    type: 'Lead Generation',
    img: report2,
    highlights: 'Target CPA bidding driving ₹261.71 cost per conversion and 9.00% CTR',
    badge: 'Live Console 02',
  },
  {
    id: 3,
    title: 'Campaign 03: App Acquisition & Solutions (app.1hourdeveloper.com)',
    type: 'App / Solutions',
    img: report3,
    highlights: 'Responsive search ads targeting user solutions with top CTR of 10.56%',
    badge: 'Live Console 03',
  },
  {
    id: 4,
    title: 'Campaign 04: Performance Max E-Commerce Scaling',
    type: 'Performance Max',
    img: campaign2,
    highlights: 'Cross-channel smart bidding driving high-value e-commerce transactions',
    badge: 'Live Dashboard 04',
  },
  {
    id: 5,
    title: 'Campaign 05: High-ROAS Google Shopping Campaigns',
    type: 'Google Shopping',
    img: campaign5,
    highlights: 'Optimized product feeds and custom margin-based bidding strategies',
    badge: 'Live Dashboard 05',
  },
];

const metaCampaigns = [
  {
    id: 1,
    title: 'Campaign 01: Mid-Funnel & Client Registration Leads',
    type: 'Lead Generation',
    img: metaReport1,
    highlights: '3,748+ high-intent leads generated across podcast & client registration funnels (over ₹7L spend)',
    badge: 'Meta Ads Manager 01',
  },
  {
    id: 2,
    title: 'Campaign 02: B2B Education & Distributor Lead Generation',
    type: 'B2B & Distribution',
    img: metaReport2,
    highlights: '592+ qualified school & distributor leads at low cost per result (₹61.60 - ₹164.19 per lead)',
    badge: 'Meta Ads Manager 02',
  },
  {
    id: 3,
    title: 'Campaign 03: School Lead & Festival Seasonal Campaigns',
    type: 'Education & Seasonal',
    img: metaReport3,
    highlights: '685 leads generated reaching 219,203 Meta accounts at ₹81.11 average cost per lead',
    badge: 'Meta Ads Manager 03',
  },
  {
    id: 4,
    title: 'Campaign 04: Mobile App Installs & Scaling (iOS & Android)',
    type: 'App Promotion & Installs',
    img: metaReport4,
    highlights: '7,010 link clicks and targeted app installs scaled across 102 campaigns (₹4.29L total spent)',
    badge: 'Meta Ads Manager 04',
  },
];

function ProjectResults() {
  const [activeTab, setActiveTab] = useState('google'); // Only two tabs: 'google' | 'meta'
  const [lightboxImg, setLightboxImg] = useState(null);

  const scrollToCampaign = (platform, index) => {
    const el = document.getElementById(`${platform}-campaign-card-${index}`);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="project-results" className="projectresults-section">
      <div className="projectresults-slide-card">
        {/* Top Wireframe Grid in center-top */}
        <div className="projectresults-grid-box" aria-hidden="true">
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
          <div className="grid-cell"></div>
        </div>

        {/* Top Header Row */}
        <div className="projectresults-top-row">
          <div className="projectresults-header-left">
            <h2 className="projectresults-title">PROJECT RESULTS</h2>
            <div className="results-status-pill">
              <span className="live-pulse"></span>
              <span>Verified Campaign Data</span>
            </div>
          </div>
        </div>

        {/* Subheader Row: ONLY TWO BUTTONS: Google Ads & Meta Ads */}
        <div className="projectresults-sub-row">
          <div className="two-buttons-toggle-group">
            <button
              type="button"
              className={`toggle-platform-btn ${activeTab === 'google' ? 'active' : ''}`}
              onClick={() => setActiveTab('google')}
            >
              <span className="btn-icon">🎯</span>
              <span>Google Ads</span>
            </button>
            <button
              type="button"
              className={`toggle-platform-btn ${activeTab === 'meta' ? 'active' : ''}`}
              onClick={() => setActiveTab('meta')}
            >
              <span className="btn-icon">📱</span>
              <span>Meta Ads</span>
            </button>
          </div>

          <div className="color-indicators" aria-hidden="true">
            <span className="pill-dot pill-sky"></span>
            <span className="pill-dot pill-blue"></span>
            <span className="pill-dot pill-navy"></span>
          </div>
        </div>

        {/* ==================== GOOGLE ADS TAB CONTENT ==================== */}
        {activeTab === 'google' && (
          <div className="tab-content-wrapper fade-in">
            {/* Sticky Holding Card Deck (Holds one card first, reveals subsequent cards on scroll) */}
            <div className="campaign-sticky-deck">
              {googleCampaigns.map((camp, idx) => (
                <div
                  key={camp.id}
                  id={`google-campaign-card-${idx}`}
                  className="sticky-card-holder"
                  style={{
                    top: `calc(88px + ${idx * 8}px)`,
                    zIndex: idx + 1,
                  }}
                >
                  <div className="campaign-dashboard-card">
                    <div className="campaign-card-header">
                      <div className="camp-header-left">
                        <span className="camp-number-badge">0{camp.id}</span>
                        <div>
                          <h3 className="camp-title">{camp.title}</h3>
                          <p className="camp-strategy">{camp.highlights}</p>
                        </div>
                      </div>
                      <span className="camp-type-pill">{camp.type}</span>
                    </div>

                    {/* Clean Campaign Screenshot */}
                    <div
                      className="dashboard-image-container"
                      onClick={() => setLightboxImg(camp.img)}
                      title="Click to view full size"
                    >
                      <img
                        src={camp.img}
                        alt={camp.title}
                        className="dashboard-screenshot-img"
                      />
                      <div className="zoom-hint-overlay">
                        <span>🔍 Click to expand screenshot</span>
                      </div>
                    </div>

                    {/* Compact Card Footer */}
                    <div className="campaign-card-footer">
                      <span className="card-step-indicator">
                        Campaign 0{camp.id} / 0{googleCampaigns.length}
                      </span>
                      {idx < googleCampaigns.length - 1 ? (
                        <button
                          type="button"
                          className="card-next-btn"
                          onClick={() => scrollToCampaign('google', idx + 1)}
                        >
                          <span>Scroll or Next</span>
                          <span className="arrow">↓</span>
                        </button>
                      ) : (
                        <span className="card-complete-badge">
                          ✓ All {googleCampaigns.length} Campaigns Displayed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== META ADS TAB CONTENT ==================== */}
        {activeTab === 'meta' && (
          <div className="tab-content-wrapper fade-in">
            {/* Sticky Holding Card Deck for Meta Ads (Holds one card first, reveals subsequent cards on scroll) */}
            <div className="campaign-sticky-deck">
              {metaCampaigns.map((camp, idx) => (
                <div
                  key={camp.id}
                  id={`meta-campaign-card-${idx}`}
                  className="sticky-card-holder"
                  style={{
                    top: `calc(88px + ${idx * 8}px)`,
                    zIndex: idx + 1,
                  }}
                >
                  <div className="campaign-dashboard-card">
                    <div className="campaign-card-header">
                      <div className="camp-header-left">
                        <span className="camp-number-badge meta-badge">0{camp.id}</span>
                        <div>
                          <h3 className="camp-title">{camp.title}</h3>
                          <p className="camp-strategy">{camp.highlights}</p>
                        </div>
                      </div>
                      <span className="camp-type-pill meta-pill">{camp.type}</span>
                    </div>

                    {/* Clean Meta Campaign Screenshot */}
                    <div
                      className="dashboard-image-container"
                      onClick={() => setLightboxImg(camp.img)}
                      title="Click to view full size"
                    >
                      <img
                        src={camp.img}
                        alt={camp.title}
                        className="dashboard-screenshot-img"
                      />
                      <div className="zoom-hint-overlay">
                        <span>🔍 Click to expand screenshot</span>
                      </div>
                    </div>

                    {/* Compact Card Footer */}
                    <div className="campaign-card-footer">
                      <span className="card-step-indicator meta-step">
                        Campaign 0{camp.id} / 0{metaCampaigns.length}
                      </span>
                      {idx < metaCampaigns.length - 1 ? (
                        <button
                          type="button"
                          className="card-next-btn meta-btn"
                          onClick={() => scrollToCampaign('meta', idx + 1)}
                        >
                          <span>Scroll or Next</span>
                          <span className="arrow">↓</span>
                        </button>
                      ) : (
                        <span className="card-complete-badge">
                          ✓ All {metaCampaigns.length} Campaigns Displayed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lightbox Modal for Full Size Screenshot View */}
        {lightboxImg && (
          <div className="lightbox-backdrop" onClick={() => setLightboxImg(null)}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close-btn"
                onClick={() => setLightboxImg(null)}
              >
                ✕
              </button>
              <img src={lightboxImg} alt="Campaign Screenshot Full Size" className="lightbox-img" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectResults;
