(() => {
  'use strict';

  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const yearEl = document.getElementById('year');
  const toastEl = document.getElementById('toast');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // Theme initialization & toggle
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  // Mobile menu drawer
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isHidden = mobileDrawer.hidden;
      mobileDrawer.hidden = !isHidden;
      menuToggle.setAttribute('aria-expanded', String(isHidden));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scrollspy for top navigation
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // Hero interactive code tabs
  const codeTabs = document.querySelectorAll('.code-tab');
  const codePanels = document.querySelectorAll('.code-panel');

  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      codePanels.forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.panel === target);
      });
    });
  });

  // Project category filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const visible = filter === 'all' || categories.includes(filter);
        card.hidden = !visible;
      });
    });
  });

  // Project architecture modal data
  const PROJECT_DETAILS = {
    movie: {
      category: 'Flagship Java Backend · MVC + REST + JDBC',
      title: 'Movie Ticket Booking System',
      summary:
        'Enterprise-style ticket booking platform built using Spring Boot, REST APIs, Hibernate/JPA, JDBC, Thymeleaf, and relational SQL storage.',
      architecture: [
        'Presentation Layer: Thymeleaf templates styled with HTML5, CSS3, and JavaScript for movie browsing, interactive seat selection, and booking receipts.',
        'Controller & API Layer: Spring Boot MVC & REST controllers handling user registration, login validation, show queries, and reservation endpoints.',
        'Service & Business Layer: Validates seat availability, enforces conflict checks, and orchestrates transactional booking confirmation.',
        'Persistence Layer: Hibernate ORM / JPA entities combined with JDBC PreparedStatement queries across relational MySQL/PostgreSQL tables.'
      ],
      schema: `users (id PK, name, email UNIQUE, password_hash)
movies (id PK, title, genre, language, duration_mins)
theatres (id PK, name, city)
shows (id PK, movie_id FK, theatre_id FK, show_time, available_seats)
bookings (id PK, user_id FK, show_id FK, seat_codes, total_amount, status)`,
      tags: ['Java', 'Spring Boot', 'REST API', 'Hibernate', 'JPA', 'JDBC', 'Thymeleaf', 'MySQL / PostgreSQL']
    },
    eduverse: {
      category: 'Full-Stack AI Platform',
      title: 'EduVerse-AI',
      summary:
        'AI-enabled learning and academic productivity platform with role-based workflows for students and teachers.',
      architecture: [
        'Frontend Layer: Built with Next.js, React, TypeScript, and Tailwind CSS for fast, responsive multi-tool views.',
        'AI & Productivity Modules: Integrated AI chat assistance alongside calculator, notes manager, study timer, exam planner, and class management.',
        'Auth & Real-Time Data: Secured user access and synchronized student/teacher records in real time using Supabase.',
        'Deployment: Hosted and continuously delivered via Vercel.'
      ],
      schema: `profiles (id PK, role ['student'|'teacher'], full_name, email)
notes (id PK, user_id FK, title, content, updated_at)
exam_plans (id PK, user_id FK, subject, exam_date, status)
classes (id PK, teacher_id FK, class_name, schedule)`,
      tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel']
    },
    dairy: {
      category: 'Operations & Inventory Management',
      title: 'Dairy Farm Product Management System',
      summary:
        'End-to-end shop management system automating catalog administration, live stock tracking, billing invoices, and sales reports.',
      architecture: [
        'Admin Console: Manage product SKUs, dairy categories, supplier companies, and user profiles.',
        'Inventory & Billing Engine: Real-time stock updates triggered during invoice generation with itemized totals.',
        'Reporting & Auth: Role-authenticated dashboard generating detailed sales summaries backed by MySQL on XAMPP.'
      ],
      schema: `categories (id PK, category_name)
companies (id PK, company_name, contact)
products (id PK, category_id FK, company_id FK, name, unit_price, stock_qty)
invoices (id PK, customer_name, total_amount, created_at)`,
      tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'XAMPP']
    },
    auth: {
      category: 'Authentication & Portfolio System',
      title: 'Web Application with User Authentication',
      summary:
        'Full-stack personal profile and portfolio portal supporting secure user registration, login, and dynamic content management.',
      architecture: [
        'Authentication Flow: Registration and login handlers validating user credentials against relational MySQL user tables via Java/JDBC and PHP.',
        'Profile & Showcase Layer: Authenticated users manage profile details, technical skills, projects, and achievements.',
        'Responsive Interface: Accessible layout built with HTML, CSS, and JavaScript for desktop and mobile viewing.'
      ],
      schema: `users (id PK, username UNIQUE, email UNIQUE, password_hash, created_at)
profiles (id PK, user_id FK, headline, bio, skills_summary)
portfolio_items (id PK, user_id FK, title, description, category)`,
      tags: ['Java', 'JDBC', 'MySQL', 'PHP', 'HTML5', 'CSS3', 'JavaScript']
    }
  };

  const modal = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalArch = document.getElementById('modal-architecture');
  const modalSchema = document.getElementById('modal-schema');
  const modalTags = document.getElementById('modal-tags');

  function openProjectModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalArch.innerHTML = '';
    data.architecture.forEach((step) => {
      const li = document.createElement('li');
      li.textContent = step;
      modalArch.appendChild(li);
    });

    if (modalSchema) {
      modalSchema.textContent = data.schema;
    }

    modalTags.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag tag-primary';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.project);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
    }
  });

  // Copy email helper
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'sanjanashirodkar47@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied email: ' + email);
      } catch {
        showToast('Email: ' + email);
      }
    });
  }

  // Contact form mailto composer
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const email = document.getElementById('sender-email').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      if (!name || !email || !message) {
        showToast('Please complete all fields before sending.');
        return;
      }

      const subject = encodeURIComponent(`Java Developer Opportunity – Message from ${name}`);
      const body = encodeURIComponent(
        `Hi Sanjana,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
      );
      window.location.href = `mailto:sanjanashirodkar47@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client...');
    });
  }
})();
