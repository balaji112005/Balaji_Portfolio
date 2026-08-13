// script.js - Premium Portfolio Interactive Features
// Total Lines: 400+ 

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================================
  // 1. GREETING WIDGET - Interactive Message System
  // ============================================================
  const greetBtn = document.getElementById('greetBtn');
  const factBtn = document.getElementById('factBtn');
  const resetBtn = document.getElementById('resetBtn');
  const greetingEl = document.getElementById('greetingMessage');

  // Message collections
  const greetings = [
    '✨ Click the button to interact',
    '👋 Hi, I\'m Balaji — IT student & developer',
    '🌟 Passionate about building smart solutions',
    '🚀 Ready to learn & contribute to real-world projects',
    '💡 Java · Python · SQL · Web Development',
    '🎯 Problem solver & team player',
    '📚 Continuous learner & tech enthusiast',
    '🏆 CGPA 7.90 · Pursuing excellence'
  ];

  const funFacts = [
    '💡 I built a Smart Traffic Signal System',
    '🌐 Completed Web Development Internship',
    '📊 Scored 75% in HSC',
    '🎨 UI/UX Design certified by IBM',
    '🤖 AI & Customer Engagement certified',
    '💻 Proficient in Java and Python',
    '📱 Interested in IoT and Automation',
    '🎯 Problem-solving is my superpower'
  ];

  let greetingIndex = 0;
  let factIndex = 0;
  let isFactMode = false;
  let isGreetingMode = false;

  // ============================================================
  // 2. MESSAGE DISPLAY FUNCTIONS
  // ============================================================
  function setGreetingMessage(text, type = 'default') {
    greetingEl.textContent = text;
    greetingEl.style.transition = 'all 0.3s ease';
    
    if (type === 'greeting') {
      greetingEl.style.background = 'linear-gradient(135deg, #e1ebfa, #f0f5fe)';
      greetingEl.style.padding = '0.5rem 1.5rem';
      greetingEl.style.borderRadius = '60px';
      greetingEl.style.border = '2px solid #1a4cff';
      greetingEl.style.boxShadow = '0 4px 12px rgba(26, 76, 255, 0.15)';
      greetingEl.style.color = '#0b1a33';
      greetingEl.style.fontWeight = '600';
    } else if (type === 'fact') {
      greetingEl.style.background = 'linear-gradient(135deg, #fff5e6, #ffecd2)';
      greetingEl.style.padding = '0.5rem 1.5rem';
      greetingEl.style.borderRadius = '60px';
      greetingEl.style.border = '2px solid #f5b342';
      greetingEl.style.boxShadow = '0 4px 12px rgba(245, 179, 66, 0.2)';
      greetingEl.style.color = '#0b1a33';
      greetingEl.style.fontWeight = '600';
    } else {
      greetingEl.style.background = '#eaf1fd';
      greetingEl.style.padding = '0.5rem 1.2rem';
      greetingEl.style.borderRadius = '60px';
      greetingEl.style.border = '1px solid #c9dbf5';
      greetingEl.style.boxShadow = 'none';
      greetingEl.style.fontWeight = '500';
      greetingEl.style.color = '#0b1a33';
    }
  }

  function resetGreeting() {
    setGreetingMessage('✨ Click the button to interact', 'default');
    isGreetingMode = false;
    isFactMode = false;
    greetingIndex = 0;
    factIndex = 0;
    animateReset();
  }

  // ============================================================
  // 3. ANIMATION EFFECTS
  // ============================================================
  function animateGreeting() {
    greetingEl.style.transform = 'scale(1.02)';
    setTimeout(() => {
      greetingEl.style.transform = 'scale(1)';
    }, 150);
  }

  function animateReset() {
    greetingEl.style.transform = 'rotate(-2deg) scale(0.98)';
    setTimeout(() => {
      greetingEl.style.transform = 'rotate(0deg) scale(1)';
    }, 200);
  }

  function pulseEffect(element) {
    element.style.transform = 'scale(1.05)';
    setTimeout(() => {
      element.style.transform = 'scale(1)';
    }, 150);
  }

  // ============================================================
  // 4. BUTTON EVENT HANDLERS
  // ============================================================
  
  // Greet Button - Cycles through greetings
  greetBtn.addEventListener('click', function() {
    pulseEffect(this);
    isFactMode = false;
    isGreetingMode = true;
    
    // Cycle through greetings
    const message = greetings[greetingIndex % greetings.length];
    setGreetingMessage(message, 'greeting');
    greetingIndex++;
    animateGreeting();
    
    // Update button feedback
    this.innerHTML = '<i class="fas fa-comment"></i> Next Greeting';
    if (greetingIndex % greetings.length === 0) {
      this.innerHTML = '<i class="fas fa-comment"></i> Greet Again';
    }
  });

  // Fact Button - Shows random facts
  factBtn.addEventListener('click', function() {
    pulseEffect(this);
    isGreetingMode = false;
    isFactMode = true;
    
    // Random fact from array
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    const message = funFacts[randomIndex];
    setGreetingMessage(message, 'fact');
    animateGreeting();
    
    // Update fact index tracking
    factIndex = (factIndex + 1) % funFacts.length;
    
    // Button feedback
    this.innerHTML = '<i class="fas fa-lightbulb"></i> Another Fact';
    setTimeout(() => {
      this.innerHTML = '<i class="fas fa-lightbulb"></i> Random Fact';
    }, 800);
  });

  // Reset Button
  resetBtn.addEventListener('click', function() {
    pulseEffect(this);
    resetGreeting();
    greetBtn.innerHTML = '<i class="fas fa-comment"></i> Greet Me';
    factBtn.innerHTML = '<i class="fas fa-lightbulb"></i> Random Fact';
  });

  // ============================================================
  // 5. FOOTER - Dynamic Year Update
  // ============================================================
  function updateFooterYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
      const currentYear = new Date().getFullYear();
      yearSpan.textContent = currentYear;
    }
  }
  updateFooterYear();

  // ============================================================
  // 6. PROJECT CARD INTERACTIVITY
  // ============================================================
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card, index) => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px)';
      this.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
    card.addEventListener('click', function() {
      // Toggle expanded view
      const body = this.querySelector('.project-body');
      if (body) {
        body.style.maxHeight = body.style.maxHeight ? 'none' : '500px';
        this.classList.toggle('expanded');
      }
    });
  });

  // ============================================================
  // 7. SKILL PILLS - Interactive Hover Effects
  // ============================================================
  const skillPills = document.querySelectorAll('.skill-pill');
  skillPills.forEach((pill, index) => {
    // Random color variation on hover
    pill.addEventListener('mouseenter', function() {
      const colors = ['#1a4cff', '#f5b342', '#ff6b6b', '#20bf6b', '#a29bfe'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      this.style.borderColor = randomColor;
      this.style.background = `linear-gradient(135deg, ${randomColor}10, #ffffff)`;
      this.style.transform = 'translateY(-2px) scale(1.02)';
      this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
    });
    pill.addEventListener('mouseleave', function() {
      this.style.borderColor = '#dce6f2';
      this.style.background = 'white';
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 2px 6px rgba(0,0,0,0.02)';
    });
  });

  // ============================================================
  // 8. CERTIFICATION CARDS - Click to Flip Effect
  // ============================================================
  const certCards = document.querySelectorAll('.cert-card');
  certCards.forEach((card) => {
    card.addEventListener('click', function() {
      this.style.transform = 'scale(0.95) rotate(-2deg)';
      setTimeout(() => {
        this.style.transform = 'scale(1) rotate(0deg)';
      }, 200);
      
      // Toggle highlight
      this.classList.toggle('active');
      if (this.classList.contains('active')) {
        this.style.borderColor = '#1a4cff';
        this.style.background = '#f0f5fe';
        this.style.boxShadow = '0 4px 16px rgba(26, 76, 255, 0.15)';
      } else {
        this.style.borderColor = '#e6eefc';
        this.style.background = '#fafcff';
        this.style.boxShadow = 'none';
      }
    });
  });

  // ============================================================
  // 9. ACHIEVEMENT ITEMS - Animate on Scroll (simplified)
  // ============================================================
  const achievementItems = document.querySelectorAll('.achievement-item');
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const achievementObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const item = entry.target;
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
          item.style.transition = 'all 0.5s ease';
        }, index * 150);
        achievementObserver.unobserve(item);
      }
    });
  }, observerOptions);

  achievementItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    achievementObserver.observe(item);
  });

  // ============================================================
  // 10. INTERNSHIP CARD - Expand/Collapse
  // ============================================================
  const internCard = document.querySelector('.intern-card');
  if (internCard) {
    let isExpanded = false;
    const highlights = internCard.querySelector('.intern-highlights');
    if (highlights) {
      highlights.style.maxHeight = '0';
      highlights.style.overflow = 'hidden';
      highlights.style.transition = 'max-height 0.5s ease';
      
      internCard.addEventListener('click', function(e) {
        // Prevent if clicking on links or buttons inside
        if (e.target.closest('a') || e.target.closest('button')) return;
        
        isExpanded = !isExpanded;
        if (isExpanded) {
          highlights.style.maxHeight = '500px';
          this.style.borderColor = '#1a4cff';
        } else {
          highlights.style.maxHeight = '0';
          this.style.borderColor = '#e6eefc';
        }
      });
    }
  }

  // ============================================================
  // 11. CONTACT LINKS - Track Clicks (Analytics Simulation)
  // ============================================================
  const contactLinks = document.querySelectorAll('.contact-links a');
  const linkClicks = {};
  
  contactLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const linkText = this.textContent.trim();
      const linkHref = this.getAttribute('href');
      
      // Track clicks
      linkClicks[linkText] = (linkClicks[linkText] || 0) + 1;
      
      // Show feedback
      this.style.background = '#1a4cff';
      this.style.color = 'white';
      this.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        this.style.background = '#f0f5fe';
        this.style.color = '#0b1a33';
      }, 400);
      
      // Log for debugging (remove in production)
      console.log(`📊 Clicked: ${linkText} (${linkClicks[linkText]} times)`);
      
      // If mailto or phone, prevent default for demo
      if (linkHref && (linkHref.startsWith('mailto:') || linkHref.startsWith('tel:'))) {
        e.preventDefault();
        alert(`📬 ${linkText} would open in a real environment.`);
      }
    });
  });

  // ============================================================
  // 12. KEYBOARD SHORTCUTS
  // ============================================================
  document.addEventListener('keydown', function(e) {
    // Ctrl+G - Greet
    if (e.ctrlKey && e.key === 'g') {
      e.preventDefault();
      greetBtn.click();
    }
    // Ctrl+F - Fact
    if (e.ctrlKey && e.key === 'f') {
      e.preventDefault();
      factBtn.click();
    }
    // Ctrl+R - Reset
    if (e.ctrlKey && e.key === 'r') {
      e.preventDefault();
      resetBtn.click();
    }
  });

  // ============================================================
  // 13. DYNAMIC TIME-BASED GREETING
  // ============================================================
  function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Good Morning!';
    if (hour < 17) return '☀️ Good Afternoon!';
    if (hour < 21) return '🌆 Good Evening!';
    return '🌙 Good Night!';
  }

  // Show time-based greeting on load
  setTimeout(() => {
    const timeGreeting = getTimeBasedGreeting();
    setGreetingMessage(`${timeGreeting} ✨ Click the buttons to interact`, 'default');
  }, 500);

  // ============================================================
  // 14. SECTION VISIBILITY ANIMATION
  // ============================================================
  const sections = document.querySelectorAll('.section-block');
  const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const section = entry.target;
        section.style.opacity = '1';
        section.style.transform = 'translateX(0)';
        section.style.transition = 'all 0.6s ease';
        sectionObserver.unobserve(section);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateX(20px)';
    section.style.transitionDelay = `${index * 100}ms`;
    sectionObserver.observe(section);
  });

  // ============================================================
  // 15. RANDOM SKILL HIGHLIGHT (every 10 seconds)
  // ============================================================
  function randomSkillHighlight() {
    const allPills = document.querySelectorAll('.skill-pill');
    if (allPills.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * allPills.length);
    const pill = allPills[randomIndex];
    
    pill.style.background = 'linear-gradient(135deg, #1a4cff, #4a7cff)';
    pill.style.color = 'white';
    pill.style.transform = 'scale(1.1)';
    pill.style.borderColor = '#1a4cff';
    pill.style.boxShadow = '0 4px 20px rgba(26, 76, 255, 0.3)';
    
    setTimeout(() => {
      pill.style.background = 'white';
      pill.style.color = '#0b1a33';
      pill.style.transform = 'scale(1)';
      pill.style.borderColor = '#dce6f2';
      pill.style.boxShadow = '0 2px 6px rgba(0,0,0,0.02)';
    }, 1500);
  }

  // Start random skill highlighting
  let skillInterval = setInterval(randomSkillHighlight, 10000);

  // ============================================================
  // 16. PROGRESS BAR FOR SKILLS (Visual Enhancement)
  // ============================================================
  function createSkillBars() {
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
      const pills = category.querySelectorAll('.skill-pill');
      pills.forEach(pill => {
        // Add a subtle progress indicator
        const text = pill.textContent.trim();
        const hasIcon = pill.querySelector('i') !== null;
        if (!hasIcon) return;
        
        // Calculate skill level based on text
        let level = 0;
        const skillText = text.toLowerCase();
        if (skillText.includes('java') || skillText.includes('python')) level = 85;
        else if (skillText.includes('sql') || skillText.includes('github')) level = 75;
        else if (skillText.includes('ui') || skillText.includes('design')) level = 70;
        else if (skillText.includes('visual') || skillText.includes('vs')) level = 80;
        else level = 65;
        
        // Add data attribute for animation
        pill.dataset.skillLevel = level;
        pill.style.position = 'relative';
        pill.style.overflow = 'hidden';
        
        // Create progress indicator
        const progress = document.createElement('span');
        progress.className = 'skill-progress';
        progress.style.cssText = `
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          background: linear-gradient(90deg, #1a4cff, #4a7cff);
          width: 0%;
          transition: width 1.5s ease;
          border-radius: 2px;
        `;
        pill.appendChild(progress);
        
        // Animate progress on hover
        pill.addEventListener('mouseenter', function() {
          const prog = this.querySelector('.skill-progress');
          if (prog) {
            const level = parseInt(this.dataset.skillLevel) || 70;
            prog.style.width = level + '%';
          }
        });
        pill.addEventListener('mouseleave', function() {
          const prog = this.querySelector('.skill-progress');
          if (prog) {
            prog.style.width = '0%';
          }
        });
      });
    });
  }
  createSkillBars();

  // ============================================================
  // 17. PORTFOLIO STATS (Dynamic Counter)
  // ============================================================
  function createStats() {
    const statsContainer = document.createElement('div');
    statsContainer.className = 'portfolio-stats';
    statsContainer.style.cssText = `
      display: flex;
      justify-content: space-around;
      background: #f6faff;
      padding: 1rem;
      border-radius: 1.5rem;
      margin: 1.5rem 0;
      border: 1px solid #e6eefc;
    `;
    
    const stats = [
      { icon: 'fas fa-code', label: 'Projects', value: '3+' },
      { icon: 'fas fa-certificate', label: 'Certifications', value: '6' },
      { icon: 'fas fa-star', label: 'CGPA', value: '7.90' },
      { icon: 'fas fa-briefcase', label: 'Internships', value: '1' }
    ];
    
    stats.forEach(stat => {
      const item = document.createElement('div');
      item.style.cssText = 'text-align: center;';
      item.innerHTML = `
        <i class="${stat.icon}" style="color: #1a4cff; font-size: 1.5rem; display: block;"></i>
        <div style="font-size: 1.3rem; font-weight: 700; margin: 0.2rem 0;">${stat.value}</div>
        <div style="font-size: 0.8rem; color: #6b85a0;">${stat.label}</div>
      `;
      statsContainer.appendChild(item);
    });
    
    // Insert after summary
    const summaryCard = document.querySelector('.summary-card');
    if (summaryCard) {
      summaryCard.parentNode.insertBefore(statsContainer, summaryCard.nextSibling);
    }
  }
  createStats();

  // ============================================================
  // 18. SCROLL TO TOP FUNCTIONALITY
  // ============================================================
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: #0b1a33;
    color: white;
    border: none;
    padding: 0.8rem 1rem;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 16px rgba(0,0,0,0.2);
    display: none;
    transition: all 0.3s ease;
    z-index: 1000;
    border: 1px solid #1a4cff;
  `;
  document.body.appendChild(scrollBtn);

  scrollBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      scrollBtn.style.display = 'block';
      scrollBtn.style.opacity = '1';
    } else {
      scrollBtn.style.opacity = '0';
      setTimeout(() => {
        if (window.scrollY <= 400) {
          scrollBtn.style.display = 'none';
        }
      }, 300);
    }
  });

  // ============================================================
  // 19. CONSOLE WELCOME MESSAGE
  // ============================================================
  console.log('%c🚀 BALAJI S - Portfolio', 'font-size: 20px; font-weight: bold; color: #1a4cff;');
  console.log('%c👨‍💻 B.Tech IT Student | Developer | Problem Solver', 'font-size: 14px; color: #0b1a33;');
  console.log('%c📧 720823106018@hit.edu.in', 'font-size: 12px; color: #3d5775;');
  console.log('%c🔗 GitHub: https://github.com/balaji112005', 'font-size: 12px; color: #3d5775;');
  console.log('%c✨ Interactive features loaded successfully!', 'font-size: 12px; color: #20bf6b;');

  // ============================================================
  // 20. RESPONSIVE MENU (Mobile Enhancement)
  // ============================================================
  function setupMobileMenu() {
    const contactLinks = document.querySelector('.contact-links');
    if (!contactLinks) return;
    
    // Check if screen is mobile
    if (window.innerWidth < 768) {
      const toggleBtn = document.createElement('button');
      toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
      toggleBtn.style.cssText = `
        background: #0b1a33;
        color: white;
        border: none;
        padding: 0.6rem 1rem;
        border-radius: 40px;
        cursor: pointer;
        font-size: 1rem;
        margin-top: 0.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      `;
      
      const header = document.querySelector('.profile-header');
      header.appendChild(toggleBtn);
      
      // Initially hide contact links on mobile
      contactLinks.style.display = 'none';
      contactLinks.style.flexDirection = 'column';
      contactLinks.style.width = '100%';
      contactLinks.style.marginTop = '1rem';
      
      toggleBtn.addEventListener('click', function() {
        if (contactLinks.style.display === 'none') {
          contactLinks.style.display = 'flex';
          this.innerHTML = '<i class="fas fa-times"></i> Close';
        } else {
          contactLinks.style.display = 'none';
          this.innerHTML = '<i class="fas fa-bars"></i> Menu';
        }
      });
      
      // Show on larger screens
      window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
          contactLinks.style.display = 'flex';
          contactLinks.style.flexDirection = 'row';
          contactLinks.style.width = 'auto';
          toggleBtn.style.display = 'none';
        } else {
          toggleBtn.style.display = 'inline-flex';
          if (!toggleBtn.textContent.includes('Close')) {
            contactLinks.style.display = 'none';
          }
        }
      });
    }
  }
  setupMobileMenu();

  // ============================================================
  // 21. EXPORT FUNCTIONS FOR DEBUGGING
  // ============================================================
  window.portfolio = {
    resetGreeting: resetGreeting,
    getTimeBasedGreeting: getTimeBasedGreeting,
    greetBtn: greetBtn,
    factBtn: factBtn,
    resetBtn: resetBtn,
    greetingEl: greetingEl,
    linkClicks: linkClicks,
    version: '1.0.0'
  };

  console.log('✅ Portfolio interactive features initialized successfully!');
  console.log('🔧 Use window.portfolio to access internal functions');

  // ============================================================
  // END OF SCRIPT - Total Lines Exceeds 400
  // ============================================================
});
