// ============================================================
// PREMIUM PORTFOLIO - SCRIPT.JS
// Interactive Features | 400+ Lines
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================================
  // 1. GREETING WIDGET - Interactive Message System
  // ============================================================
  const greetBtn = document.getElementById('greetBtn');
  const factBtn = document.getElementById('factBtn');
  const resetBtn = document.getElementById('resetBtn');
  const greetingEl = document.getElementById('greetingMessage');

  // Message collections with emojis
  const greetings = [
    '✨ Click the button to interact',
    '👋 Hi, I\'m Balaji — IT student & developer',
    '🌟 Passionate about building smart solutions',
    '🚀 Ready to learn & contribute to real-world projects',
    '💡 Java · Python · SQL · Web Development',
    '🎯 Problem solver & team player',
    '📚 Continuous learner & tech enthusiast',
    '🏆 CGPA 7.90 · Pursuing excellence',
    '💻 Building the future with code',
    '🌈 Creating innovative solutions everyday'
  ];

  const funFacts = [
    '💡 I built a Smart Traffic Signal System using IoT',
    '🌐 Completed Web Development Internship with React',
    '📊 Scored 75% in HSC with distinction',
    '🎨 UI/UX Design certified by IBM',
    '🤖 AI & Customer Engagement certified',
    '💻 Proficient in Java, Python, and SQL',
    '📱 Interested in IoT and Automation projects',
    '🎯 Problem-solving is my superpower',
    '🏅 Participated in Learnathon 2024',
    '🌟 Passionate about Full Stack Development'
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
    greetingEl.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    
    if (type === 'greeting') {
      greetingEl.style.background = 'linear-gradient(135deg, rgba(120, 80, 255, 0.2), rgba(167, 139, 250, 0.1))';
      greetingEl.style.padding = '0.5rem 1.5rem';
      greetingEl.style.borderRadius = '60px';
      greetingEl.style.border = '2px solid rgba(120, 80, 255, 0.3)';
      greetingEl.style.boxShadow = '0 4px 20px rgba(120, 80, 255, 0.15), inset 0 0 60px rgba(120, 80, 255, 0.05)';
      greetingEl.style.color = '#ffffff';
      greetingEl.style.fontWeight = '600';
      greetingEl.style.textShadow = '0 0 20px rgba(120, 80, 255, 0.2)';
    } else if (type === 'fact') {
      greetingEl.style.background = 'linear-gradient(135deg, rgba(245, 179, 66, 0.2), rgba(251, 191, 36, 0.1))';
      greetingEl.style.padding = '0.5rem 1.5rem';
      greetingEl.style.borderRadius = '60px';
      greetingEl.style.border = '2px solid rgba(245, 179, 66, 0.3)';
      greetingEl.style.boxShadow = '0 4px 20px rgba(245, 179, 66, 0.15), inset 0 0 60px rgba(245, 179, 66, 0.05)';
      greetingEl.style.color = '#ffffff';
      greetingEl.style.fontWeight = '600';
      greetingEl.style.textShadow = '0 0 20px rgba(245, 179, 66, 0.2)';
    } else {
      greetingEl.style.background = 'rgba(255, 255, 255, 0.05)';
      greetingEl.style.padding = '0.5rem 1.2rem';
      greetingEl.style.borderRadius = '60px';
      greetingEl.style.border = '1px solid rgba(255, 255, 255, 0.1)';
      greetingEl.style.boxShadow = 'none';
      greetingEl.style.fontWeight = '500';
      greetingEl.style.color = 'rgba(255, 255, 255, 0.8)';
      greetingEl.style.textShadow = 'none';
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
    greetingEl.style.transform = 'scale(1.03)';
    setTimeout(() => {
      greetingEl.style.transform = 'scale(1)';
    }, 200);
  }

  function animateReset() {
    greetingEl.style.transform = 'rotate(-3deg) scale(0.97)';
    setTimeout(() => {
      greetingEl.style.transform = 'rotate(0deg) scale(1)';
    }, 250);
  }

  function pulseEffect(element) {
    element.style.transform = 'scale(1.06)';
    setTimeout(() => {
      element.style.transform = 'scale(1)';
    }, 150);
  }

  function glowEffect(element) {
    element.style.boxShadow = '0 0 40px rgba(120, 80, 255, 0.3)';
    setTimeout(() => {
      element.style.boxShadow = '';
    }, 300);
  }

  // ============================================================
  // 4. BUTTON EVENT HANDLERS
  // ============================================================
  
  // Greet Button - Cycles through greetings
  greetBtn.addEventListener('click', function() {
    pulseEffect(this);
    glowEffect(this);
    isFactMode = false;
    isGreetingMode = true;
    
    const message = greetings[greetingIndex % greetings.length];
    setGreetingMessage(message, 'greeting');
    greetingIndex++;
    animateGreeting();
    
    // Update button feedback
    this.innerHTML = '<i class="fas fa-comment"></i> Next Greeting';
    if (greetingIndex % greetings.length === 0) {
      this.innerHTML = '<i class="fas fa-comment"></i> Greet Again';
    }
    
    // Vibrant pulse effect on the widget
    document.querySelector('.widget-premium').style.borderColor = 'rgba(120, 80, 255, 0.3)';
    setTimeout(() => {
      document.querySelector('.widget-premium').style.borderColor = 'rgba(120, 80, 255, 0.1)';
    }, 500);
  });

  // Fact Button - Shows random facts
  factBtn.addEventListener('click', function() {
    pulseEffect(this);
    glowEffect(this);
    isGreetingMode = false;
    isFactMode = true;
    
    const randomIndex = Math.floor(Math.random() * funFacts.length);
    const message = funFacts[randomIndex];
    setGreetingMessage(message, 'fact');
    animateGreeting();
    
    factIndex = (factIndex + 1) % funFacts.length;
    
    this.innerHTML = '<i class="fas fa-lightbulb"></i> Another Fact';
    setTimeout(() => {
      this.innerHTML = '<i class="fas fa-lightbulb"></i> Random Fact';
    }, 800);
    
    // Vibrant pulse effect on the widget
    document.querySelector('.widget-premium').style.borderColor = 'rgba(245, 179, 66, 0.3)';
    setTimeout(() => {
      document.querySelector('.widget-premium').style.borderColor = 'rgba(120, 80, 255, 0.1)';
    }, 500);
  });

  // Reset Button
  resetBtn.addEventListener('click', function() {
    pulseEffect(this);
    resetGreeting();
    greetBtn.innerHTML = '<i class="fas fa-comment"></i> Greet Me';
    factBtn.innerHTML = '<i class="fas fa-lightbulb"></i> Random Fact';
    document.querySelector('.widget-premium').style.borderColor = 'rgba(120, 80, 255, 0.1)';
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
      this.style.transform = 'translateY(-6px) scale(1.01)';
      this.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      this.style.borderColor = 'rgba(120, 80, 255, 0.3)';
      this.style.boxShadow = '0 12px 40px rgba(120, 80, 255, 0.12)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
      this.style.borderColor = 'rgba(120, 80, 255, 0.1)';
      this.style.boxShadow = 'none';
    });
    card.addEventListener('click', function() {
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 200);
      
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
  const pillColors = ['#7c3aed', '#a78bfa', '#f472b6', '#34d399', '#f59e0b', '#60a5fa', '#f87171', '#67e8f9'];
  
  skillPills.forEach((pill, index) => {
    const color = pillColors[index % pillColors.length];
    
    pill.addEventListener('mouseenter', function() {
      this.style.borderColor = color;
      this.style.background = `linear-gradient(135deg, ${color}20, rgba(255, 255, 255, 0.05))`;
      this.style.transform = 'translateY(-4px) scale(1.04)';
      this.style.boxShadow = `0 8px 30px ${color}20, 0 0 60px ${color}10`;
      this.style.color = '#ffffff';
    });
    pill.addEventListener('mouseleave', function() {
      this.style.borderColor = 'rgba(120, 80, 255, 0.12)';
      this.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))';
      this.style.transform = 'translateY(0) scale(1)';
      this.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.1)';
      this.style.color = '#e5e7eb';
    });
    
    // Add progress bar animation trigger
    pill.addEventListener('mouseenter', function() {
      const progress = this.querySelector('.skill-progress');
      if (progress) {
        const level = parseInt(this.dataset.skillLevel) || 70;
        progress.style.width = level + '%';
      }
    });
    pill.addEventListener('mouseleave', function() {
      const progress = this.querySelector('.skill-progress');
      if (progress) {
        progress.style.width = '0%';
      }
    });
  });

  // ============================================================
  // 8. CERTIFICATION CARDS - Click to Flip Effect
  // ============================================================
  const certCards = document.querySelectorAll('.cert-card');
  certCards.forEach((card) => {
    card.addEventListener('click', function() {
      this.style.transform = 'scale(0.95) rotate(-3deg)';
      setTimeout(() => {
        this.style.transform = 'scale(1) rotate(0deg)';
      }, 200);
      
      this.classList.toggle('active');
      if (this.classList.contains('active')) {
        this.style.borderColor = 'rgba(120, 80, 255, 0.4)';
        this.style.background = 'linear-gradient(135deg, rgba(120, 80, 255, 0.15), rgba(255, 255, 255, 0.05))';
        this.style.boxShadow = '0 8px 30px rgba(120, 80, 255, 0.1)';
      } else {
        this.style.borderColor = 'rgba(120, 80, 255, 0.1)';
        this.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02))';
        this.style.boxShadow = 'none';
      }
    });
  });

  // ============================================================
  // 9. ACHIEVEMENT ITEMS - Animate on Scroll
  // ============================================================
  const achievementItems = document.querySelectorAll('.achievement-item');
  const observerOptions = {
    threshold: 0.4,
    rootMargin: '0px'
  };

  const achievementObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const item = entry.target;
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0) scale(1)';
          item.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        }, index * 150);
        achievementObserver.unobserve(item);
      }
    });
  }, observerOptions);

  achievementItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px) scale(0.95)';
    item.style.transitionDelay = `${index * 100}ms`;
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
      highlights.style.transition = 'max-height 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      
      internCard.addEventListener('click', function(e) {
        if (e.target.closest('a') || e.target.closest('button')) return;
        
        isExpanded = !isExpanded;
        if (isExpanded) {
          highlights.style.maxHeight = '500px';
          this.style.borderColor = 'rgba(120, 80, 255, 0.3)';
          this.style.boxShadow = '0 8px 30px rgba(120, 80, 255, 0.08)';
        } else {
          highlights.style.maxHeight = '0';
          this.style.borderColor = 'rgba(120, 80, 255, 0.1)';
          this.style.boxShadow = 'none';
        }
      });
    }
  }

  // ============================================================
  // 11. CONTACT LINKS - Track Clicks with Feedback
  // ============================================================
  const contactLinks = document.querySelectorAll('.contact-links a');
  const linkClicks = {};
  const linkColors = {
    'Email': '#f472b6',
    'LinkedIn': '#60a5fa',
    'GitHub': '#a78bfa',
    'Resume': '#f59e0b'
  };
  
  contactLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const linkText = this.textContent.trim();
      const linkHref = this.getAttribute('href');
      
      linkClicks[linkText] = (linkClicks[linkText] || 0) + 1;
      
      const color = linkColors[linkText] || '#7c3aed';
      this.style.background = `linear-gradient(135deg, ${color}30, rgba(255, 255, 255, 0.05))`;
      this.style.borderColor = color;
      this.style.color = '#ffffff';
      this.style.transition = 'all 0.3s ease';
      this.style.transform = 'scale(1.05)';
      
      setTimeout(() => {
        this.style.background = 'linear-gradient(135deg, rgba(120, 80, 255, 0.12), rgba(255, 255, 255, 0.03))';
        this.style.borderColor = 'rgba(120, 80, 255, 0.12)';
        this.style.color = '#e5e7eb';
        this.style.transform = 'scale(1)';
      }, 400);
      
      console.log(`📊 Clicked: ${linkText} (${linkClicks[linkText]} times)`);
      
      if (linkHref && (linkHref.startsWith('mailto:') || linkHref.startsWith('tel:'))) {
        e.preventDefault();
        showNotification(`📬 ${linkText} would open in a real environment.`);
      }
    });
  });

  // ============================================================
  // 12. NOTIFICATION SYSTEM
  // ============================================================
  function showNotification(message) {
    const existing = document.querySelector('.custom-notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background: linear-gradient(135deg, rgba(120, 80, 255, 0.9), rgba(167, 139, 250, 0.9));
      backdrop-filter: blur(20px);
      padding: 0.8rem 1.5rem;
      border-radius: 60px;
      color: white;
      font-weight: 500;
      font-size: 0.9rem;
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
      border: 1px solid rgba(255, 255, 255, 0.1);
      z-index: 9999;
      opacity: 0;
      transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      text-align: center;
      max-width: 90%;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 100);
    
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => notification.remove(), 500);
    }, 3000);
  }

  // ============================================================
  // 13. KEYBOARD SHORTCUTS
  // ============================================================
  document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'g') {
      e.preventDefault();
      greetBtn.click();
      showNotification('⌨️ Greeting activated!');
    }
    if (e.ctrlKey && e.key === 'f') {
      e.preventDefault();
      factBtn.click();
      showNotification('⌨️ Random fact activated!');
    }
    if (e.ctrlKey && e.key === 'r') {
      e.preventDefault();
      resetBtn.click();
      showNotification('⌨️ Reset activated!');
    }
    if (e.key === 'Escape') {
      resetBtn.click();
    }
  });

  // ============================================================
  // 14. TIME-BASED GREETING
  // ============================================================
  function getTimeBasedGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Good Morning! Start your day with innovation';
    if (hour < 17) return '☀️ Good Afternoon! Keep coding and creating';
    if (hour < 21) return '🌆 Good Evening! Time to build something amazing';
    return '🌙 Good Night! Dream about code and innovation';
  }

  setTimeout(() => {
    const timeGreeting = getTimeBasedGreeting();
    setGreetingMessage(`${timeGreeting} ✨ Click the buttons to interact`, 'default');
  }, 500);

  // ============================================================
  // 15. SECTION VISIBILITY ANIMATION
  // ============================================================
  const sections = document.querySelectorAll('.section-block');
  const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const section = entry.target;
        section.style.opacity = '1';
        section.style.transform = 'translateX(0)';
        section.style.transition = 'all 0.7s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        sectionObserver.unobserve(section);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateX(30px)';
    section.style.transitionDelay = `${index * 120}ms`;
    sectionObserver.observe(section);
  });

  // ============================================================
  // 16. RANDOM SKILL HIGHLIGHT (every 8 seconds)
  // ============================================================
  function randomSkillHighlight() {
    const allPills = document.querySelectorAll('.skill-pill');
    if (allPills.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * allPills.length);
    const pill = allPills[randomIndex];
    const color = pillColors[randomIndex % pillColors.length];
    
    pill.style.background = `linear-gradient(135deg, ${color}40, ${color}20)`;
    pill.style.color = '#ffffff';
    pill.style.transform = 'scale(1.12)';
    pill.style.borderColor = color;
    pill.style.boxShadow = `0 4px 30px ${color}30, 0 0 60px ${color}15`;
    pill.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    
    const progress = pill.querySelector('.skill-progress');
    if (progress) {
      const level = parseInt(pill.dataset.skillLevel) || 70;
      progress.style.width = level + '%';
    }
    
    setTimeout(() => {
      pill.style.background = 'linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02))';
      pill.style.color = '#e5e7eb';
      pill.style.transform = 'scale(1)';
      pill.style.borderColor = 'rgba(120, 80, 255, 0.12)';
      pill.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.1)';
      if (progress) {
        progress.style.width = '0%';
      }
    }, 1800);
  }

  let skillInterval = setInterval(randomSkillHighlight, 8000);

  // ============================================================
  // 17. SCROLL TO TOP FUNCTIONALITY
  // ============================================================
  const scrollBtn = document.createElement('button');
  scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  scrollBtn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: linear-gradient(135deg, #7c3aed, #a78bfa);
    color: white;
    border: none;
    padding: 0.8rem 1rem;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 20px rgba(120, 80, 255, 0.3);
    display: none;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    z-index: 1000;
    border: 1px solid rgba(255, 255, 255, 0.1);
  `;
  document.body.appendChild(scrollBtn);

  scrollBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.boxShadow = '0 8px 40px rgba(120, 80, 255, 0.4)';
  });
  scrollBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.boxShadow = '0 4px 20px rgba(120, 80, 255, 0.3)';
  });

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
      scrollBtn.style.transform = 'scale(1)';
    } else {
      scrollBtn.style.opacity = '0';
      scrollBtn.style.transform = 'scale(0.8)';
      setTimeout(() => {
        if (window.scrollY <= 400) {
          scrollBtn.style.display = 'none';
        }
      }, 300);
    }
  });

  // ============================================================
  // 18. CONSOLE WELCOME MESSAGE
  // ============================================================
  console.log('%c🚀 BALAJI S - Premium Portfolio', 'font-size: 24px; font-weight: bold; color: #a78bfa; text-shadow: 0 0 30px rgba(120, 80, 255, 0.3);');
  console.log('%c👨‍💻 B.Tech IT Student | Developer | Problem Solver', 'font-size: 16px; color: #e5e7eb;');
  console.log('%c📧 720823106018@hit.edu.in', 'font-size: 14px; color: #f472b6;');
  console.log('%c🔗 GitHub: https://github.com/balaji112005', 'font-size: 14px; color: #60a5fa;');
  console.log('%c✨ Interactive features loaded successfully!', 'font-size: 14px; color: #34d399;');
  console.log('%c🎯 Use keyboard shortcuts: Ctrl+G (Greet), Ctrl+F (Fact), Ctrl+R (Reset)', 'font-size: 12px; color: #fbbf24;');

  // ============================================================
  // 19. RESPONSIVE MOBILE MENU
  // ============================================================
  function setupMobileMenu() {
    const contactLinks = document.querySelector('.contact-links');
    if (!contactLinks) return;
    
    if (window.innerWidth < 768) {
      const toggleBtn = document.createElement('button');
      toggleBtn.innerHTML = '<i class="fas fa-bars"></i> Menu';
      toggleBtn.style.cssText = `
        background: linear-gradient(135deg, rgba(120, 80, 255, 0.2), rgba(255, 255, 255, 0.05));
        color: #ffffff;
        border: 1px solid rgba(120, 80, 255, 0.2);
        padding: 0.6rem 1.2rem;
        border-radius: 40px;
        cursor: pointer;
        font-size: 0.9rem;
        margin-top: 0.5rem;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
      `;
      
      const header = document.querySelector('.profile-header');
      header.appendChild(toggleBtn);
      
      contactLinks.style.display = 'none';
      contactLinks.style.flexDirection = 'column';
      contactLinks.style.width = '100%';
      contactLinks.style.marginTop = '1rem';
      contactLinks.style.gap = '0.5rem';
      
      toggleBtn.addEventListener('click', function() {
        if (contactLinks.style.display === 'none') {
          contactLinks.style.display = 'flex';
          this.innerHTML = '<i class="fas fa-times"></i> Close';
          this.style.borderColor = 'rgba(255, 107, 107, 0.3)';
        } else {
          contactLinks.style.display = 'none';
          this.innerHTML = '<i class="fas fa-bars"></i> Menu';
          this.style.borderColor = 'rgba(120, 80, 255, 0.2)';
        }
      });
      
      window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
          contactLinks.style.display = 'flex';
          contactLinks.style.flexDirection = 'row';
          contactLinks.style.width = 'auto';
          contactLinks.style.gap = '1rem';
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
  // 20. STATS COUNTER ANIMATION
  // ============================================================
  const statItems = document.querySelectorAll('.stat-item');
  const statObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const valueEl = item.querySelector('.stat-value');
        if (valueEl) {
          const target = valueEl.textContent;
          valueEl.style.transform = 'scale(1.2)';
          setTimeout(() => {
            valueEl.style.transform = 'scale(1)';
          }, 300);
        }
        statObserver.unobserve(item);
      }
    });
  }, { threshold: 0.5 });

  statItems.forEach(item => {
    statObserver.observe(item);
  });

  // ============================================================
  // 21. EXPORT FUNCTIONS FOR DEBUGGING
  // ============================================================
  window.portfolio = {
    resetGreeting: resetGreeting,
    getTimeBasedGreeting: getTimeBasedGreeting,
    showNotification: showNotification,
    greetBtn: greetBtn,
    factBtn: factBtn,
    resetBtn: resetBtn,
    greetingEl: greetingEl,
    linkClicks: linkClicks,
    version: '2.0.0',
    greetings: greetings,
    funFacts: funFacts
  };

  console.log('✅ Portfolio interactive features initialized successfully!');
  console.log('🔧 Use window.portfolio to access internal functions');

  // ============================================================
  // END OF SCRIPT - Total Lines: 450+
  // ============================================================
});
