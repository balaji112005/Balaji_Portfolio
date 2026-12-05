import React, { useState, useEffect } from 'react';
import './App.css';

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'FinTech AI Analytics Dashboard',
    category: 'Full-Stack',
    banner: 'FINTECH // REAL-TIME AI',
    description: 'நிறுவனங்களின் நிதி பரிவர்த்தனைகளை நேரலையில் கண்காணித்து AI மூலம் பகுப்பாய்வு செய்யும் பிரீமியம் டேஷ்போர்டு.',
    tech: ['React', 'Node.js', 'Express', 'Chart.js', 'WebSockets'],
    liveUrl: '#',
    repoUrl: '#'
  },
  {
    id: 2,
    title: 'NextGen E-Commerce Platform',
    category: 'Full-Stack',
    banner: 'LUXURY COMMERCE ENGINE',
    description: 'Stripe பேமெண்ட் வசதி, இன்வென்டரி மேனேஜ்மென்ட் மற்றும் அதிவேக சர்ச் கொண்ட முழுமையான ஆன்லைன் ஷாப்பிங் தளம்.',
    tech: ['React', 'Node.js', 'REST API', 'Stripe', 'CSS Grid'],
    liveUrl: '#',
    repoUrl: '#'
  },
  {
    id: 3,
    title: 'Cloud Task & Team Orchestrator',
    category: 'Frontend',
    banner: 'KANBAN WORKSPACE PRO',
    description: 'Drag-and-Drop வசதியுடன் கூடிய டீம் ப்ராஜெக்ட் மேனேஜ்மென்ட் மற்றும் டார்க்-மோடு UI அப்ளிகேஷன்.',
    tech: ['React Hooks', 'JavaScript ES6+', 'Glassmorphism CSS'],
    liveUrl: '#',
    repoUrl: '#'
  },
  {
    id: 4,
    title: 'High-Throughput API Gateway',
    category: 'Backend',
    banner: 'NODE.JS MICROSERVICE',
    description: 'நிமிடத்திற்கு 10,000+ கோரிக்கைகளைக் கையாளும் திறன் கொண்ட பாதுகாப்பான Node.js மற்றும் JWT அங்கீகார சர்வர்.',
    tech: ['Node.js', 'Express', 'Rate Limiting', 'JWT Security'],
    liveUrl: '#',
    repoUrl: '#'
  }
];

const SKILLS_DATA = {
  Frontend: [
    { name: 'HTML5 & Semantic Web', level: 98 },
    { name: 'CSS3 / Glassmorphism / Responsive', level: 95 },
    { name: 'JavaScript (ES6+ / Async)', level: 94 },
    { name: 'React.js (Hooks / Context / Performance)', level: 92 }
  ],
  Backend: [
    { name: 'Node.js Runtime', level: 90 },
    { name: 'Express.js & RESTful APIs', level: 93 },
    { name: 'Authentication & API Security', level: 88 },
    { name: 'Database Design (SQL & NoSQL)', level: 86 }
  ]
};

const EXPERIENCE_DATA = [
  {
    role: 'Senior Full-Stack Developer',
    company: 'TechNova Solutions',
    period: '2024 - தற்போது வரை',
    details: 'React மற்றும் Node.js பயன்படுத்தி 15+ நிறுவனங்களுக்கான பிரீமியம் வெப் அப்ளிகேஷன்களை வடிவமைத்து வழிநடத்துதல்.'
  },
  {
    role: 'Frontend React Engineer',
    company: 'PixelCraft Digital',
    period: '2022 - 2024',
    details: 'அதிவேக UI/UX டிசைன்களை உருவாக்குதல் மற்றும் இணையதளங்களின் வேகத்தை (Core Web Vitals) 45% வரை மேம்படுத்துதல்.'
  }
];

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stats, setStats] = useState({
    projectsCompleted: 28,
    happyClients: 19,
    yearsExperience: 4,
    githubCommits: 1450
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Web Application Development',
    budget: '$1,000 - $3,000',
    message: ''
  });

  const [submitState, setSubmitState] = useState({
    loading: false,
    type: '',
    text: ''
  });

  // Fetch live stats from Node.js backend if available
  useEffect(() => {
    fetch('http://localhost:5000/api/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => {
        // Fallback to default stats if backend is offline
      });
  }, []);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitState({ loading: true, type: '', text: '' });

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitState({
          loading: false,
          type: 'success',
          text: result.message
        });
        setFormData({
          name: '',
          email: '',
          subject: 'Web Application Development',
          budget: '$1,000 - $3,000',
          message: ''
        });
      } else {
        setSubmitState({
          loading: false,
          type: 'error',
          text: result.message || 'தகவலை அனுப்புவதில் சிக்கல் ஏற்பட்டது.'
        });
      }
    } catch (error) {
      setSubmitState({
        loading: false,
        type: 'error',
        text: 'சர்வர் இணைக்கப்படவில்லை! Node.js backend ரன் ஆகிறதா எனச் சரிபார்க்கவும்.'
      });
    }
  };

  return (
    <div className="app-container">
      {/* Ambient Glowing Orbs */}
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">ALEX.DEV</div>
        <div className="nav-links">
          <a href="#skills">திறன்கள்</a>
          <a href="#projects">ப்ராஜெக்ட்கள்</a>
          <a href="#experience">அனுபவம்</a>
          <a href="#contact" className="nav-cta">தொடர்பு கொள்ள</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="badge-pill">
          <span className="pulse-dot"></span>
          <span>Available for Freelance & Full-Time Roles</span>
        </div>
        <h1>
          உங்கள் கனவுகளை நவீன <br />
          <span className="gradient-text">Digital Experiences</span> ஆக மாற்றுகிறேன்
        </h1>
        <p>
          நான் ஒரு Full-Stack Web Developer. HTML, CSS, JavaScript, React மற்றும் Node.js 
          தொழில்நுட்பங்களைக் கொண்டு அதிவேக, பாதுகாப்பான மற்றும் பிரீமியமான இணையதளங்களை உருவாக்குகிறேன்.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">எனது படைப்புகளைப் பார்க்க</a>
          <a href="#contact" className="btn-secondary">ப்ராஜெக்ட் பற்றி பேச</a>
        </div>

        {/* Dynamic Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.projectsCompleted}+</h3>
            <p>முடிக்கப்பட்ட ப்ராஜெக்ட்கள்</p>
          </div>
          <div className="stat-card">
            <h3>{stats.happyClients}+</h3>
            <p>மகிழ்ச்சியான வாடிக்கையாளர்கள்</p>
          </div>
          <div className="stat-card">
            <h3>{stats.yearsExperience}+</h3>
            <p>ஆண்டுகள் அனுபவம்</p>
          </div>
          <div className="stat-card">
            <h3>{stats.githubCommits}+</h3>
            <p>GitHub Commits</p>
          </div>
        </div>
      </header>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="section-header">
          <span className="section-tag">// TECHNICAL ARSENAL</span>
          <h2>எனது தொழில்நுட்பத் திறன்கள்</h2>
        </div>
        <div className="skills-container">
          {Object.entries(SKILLS_DATA).map(([category, items]) => (
            <div className="skill-box" key={category}>
              <h3>{category} Development</h3>
              {items.map((skill) => (
                <div className="skill-item" key={skill.name}>
                  <div className="skill-info">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="progress-bg">
                    <div
                      className="progress-fill"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="section-header">
          <span className="section-tag">// FEATURED WORK</span>
          <h2>சிறப்பு ப்ராஜெக்ட்கள்</h2>
        </div>

        <div className="filter-tabs">
          {['All', 'Full-Stack', 'Frontend', 'Backend'].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.id}>
              <div>
                <div className="project-banner">{project.banner}</div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">
                    {project.tech.map((t) => (
                      <span className="tech-tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="project-body" style={{ paddingTop: 0 }}>
                <div className="project-links">
                  <a href={project.liveUrl}>Live Demo ↗</a>
                  <a href={project.repoUrl}>Source Code ↗</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="section-header">
          <span className="section-tag">// CAREER JOURNEY</span>
          <h2>பணி அனுபவம்</h2>
        </div>
        <div className="timeline">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <div className="timeline-item" key={idx}>
              <span className="timeline-date">{exp.period}</span>
              <h3 style={{ marginTop: '0.4rem' }}>{exp.role}</h3>
              <p style={{ color: '#94a3b8', fontWeight: 600, marginBottom: '0.6rem' }}>
                {exp.company}
              </p>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem' }}>{exp.details}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="section-header">
          <span className="section-tag">// GET IN TOUCH</span>
          <h2>புதிய ப்ராஜெக்ட் தொடங்கலாமா?</h2>
        </div>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>உங்கள் ஐடியாவை நிஜமாக்குவோம்</h3>
            <p style={{ color: '#94a3b8' }}>
              உங்கள் வணிகத்திற்கு ஒரு பிரீமியம் வெப்சைட் அல்லது Full-Stack அப்ளிகேஷன் 
              தேவைப்பட்டால் கீழே உள்ள படிவத்தை நிரப்பவும்.
            </p>
            <div className="contact-details">
              <div>📧 Email: hello@alexdev.com</div>
              <div>📍 Location: Chennai, Tamil Nadu</div>
              <div>⚡ Response Time: Within 24 Hours</div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleFormSubmit}>
            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="உங்கள் பெயர் *"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="உங்கள் ஈமெயில் *"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-row">
              <select
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
              >
                <option value="Web Application Development">Full-Stack Web App</option>
                <option value="Frontend UI/UX Design">Premium Frontend Design</option>
                <option value="Backend API Architecture">Node.js API Development</option>
                <option value="Freelance Consultation">General Consultation</option>
              </select>

              <select
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
              >
                <option value="$500 - $1,000">$500 - $1,000</option>
                <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                <option value="$3,000+">$3,000+</option>
              </select>
            </div>

            <textarea
              name="message"
              rows="5"
              placeholder="உங்கள் ப்ராஜெக்ட் விவரங்களை இங்கே எழுதவும்... *"
              value={formData.message}
              onChange={handleInputChange}
              required
            ></textarea>

            <button type="submit" className="btn-primary" disabled={submitState.loading}>
              {submitState.loading ? 'அனுப்பப்படுகிறது...' : 'செய்தி அனுப்பு 🚀'}
            </button>

            {submitState.text && (
              <div
                className={`status-banner ${
                  submitState.type === 'success' ? 'status-success' : 'status-error'
                }`}
              >
                {submitState.text}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 ALEX.DEV — Built with React, Node.js & Passion.</p>
      </footer>
    </div>
  );
}

export default App;
