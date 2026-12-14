import Navbar from './components/Navbar/Navbar';
import AboutMe from './components/AboutMe/AboutMe';
import WhatIDo from './components/WhatIDo/WhatIDo';
import SkillsTools from './components/SkillsTools/SkillsTools';
import ProjectResults from './components/ProjectResults/ProjectResults';
import ContactMe from './components/ContactMe/ContactMe';
import './App.css';

function App() {
  return (
    <div className="portfolio-app">
      <Navbar />

      <main className="main-content">
        {/* About Me Section Component */}
        <AboutMe />

        {/* What I Do Section Component */}
        <WhatIDo />

        {/* Skills & Tools Section Component */}
        <SkillsTools />

        {/* Project Results Section Component */}
        <ProjectResults />

        {/* Contact Me Section Component */}
        <ContactMe />
      </main>

      <footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Mahammad Rafi. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
