const ICONS = {
  github: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  linkedin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  medium: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/></svg>`,
  mail: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  external: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

function renderPortfolio() {
  const { personal, projects, skills, education, blog } = PORTFOLIO_DATA;
  const app = document.getElementById('app');

  app.innerHTML = `
    <section class="hero" id="top">
      <div class="container">
        <div class="hero-grid">
          <div>
            <div class="status-pill">
              <span class="status-pulse"></span>
              <span>${personal.badge}</span>
            </div>
            <h1 class="hero-title">
              Hi, I'm <span class="gradient-text">${personal.name}</span>.
            </h1>
            <p class="hero-subtitle">${personal.title} · ${personal.tagline}</p>
            <p class="hero-bio">${personal.bio}</p>
            <div class="hero-actions">
              <a href="https://rutvejwaghela.com/DAA/" target="_blank" rel="noopener" class="btn btn-primary">
                ${ICONS.external} Explore DAA Project
              </a>
              <a href="#projects" class="btn btn-secondary">View Work</a>
              <a href="#contact" class="btn btn-secondary">Get in Touch</a>
            </div>
            <div class="hero-socials">
              <a href="${personal.socials.github}" target="_blank" rel="noopener" class="icon-btn" aria-label="GitHub">${ICONS.github}</a>
              <a href="${personal.socials.linkedin}" target="_blank" rel="noopener" class="icon-btn" aria-label="LinkedIn">${ICONS.linkedin}</a>
              <a href="${personal.socials.blog}" target="_blank" rel="noopener" class="icon-btn" aria-label="Medium">${ICONS.medium}</a>
              <a href="${personal.socials.email}" class="icon-btn" aria-label="Email">${ICONS.mail}</a>
            </div>
          </div>

          <div class="terminal-card" aria-label="DAA autonomous SRE workflow preview">
            <div class="terminal-header">
              <div class="terminal-dots"><span></span><span></span><span></span></div>
              <span class="terminal-title">daa-agent · autonomous-sre</span>
            </div>
            <div class="terminal-body">
              <div><span class="t-muted">$</span> <span class="t-cmd">docker run rutvej1/daa-standalone</span></div>
              <div><span class="t-accent">[ingest]</span> webhook received: <span class="t-sky">RedisOOMError</span></div>
              <div><span class="t-accent">[dedup]</span> sha256=9f3a..c1 -> new incident</div>
              <div><span class="t-accent">[agent]</span> reading git diff + logs + traces</div>
              <div><span class="t-accent">[root-cause]</span> unbounded cache key TTL</div>
              <div><span class="t-accent">[github]</span> opened PR #142 with patch + postmortem</div>
              <div><span class="t-muted">↳ live at</span> <a href="https://rutvejwaghela.com/DAA/" target="_blank" rel="noopener" class="t-sky">rutvejwaghela.com/DAA/</a></div>
            </div>
          </div>
        </div>

        <div class="highlights-grid">
          ${personal.highlights.map(h => `
            <div class="highlight-card">
              <div class="highlight-value">${h.value}</div>
              <div class="highlight-label">${h.label}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="projects">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="section-eyebrow">Open Source & Systems</div>
            <h2 class="section-title">Featured Projects</h2>
          </div>
          <a href="${personal.socials.github}" target="_blank" rel="noopener" class="nav-link">All repositories ↗</a>
        </div>

        <div class="projects-stack">
          ${projects.map(p => `
            <article class="card ${p.featured ? 'featured' : ''}">
              <div class="project-top">
                <div>
                  <span class="project-badge">${p.badge}</span>
                  <h3 class="project-title">${p.name}</h3>
                </div>
                <div class="project-links">
                  ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary">${ICONS.external} Live Site</a>` : ''}
                  ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" rel="noopener" class="btn btn-secondary">${ICONS.github} GitHub</a>` : ''}
                </div>
              </div>
              <p class="project-summary">${p.summary}</p>
              <ul class="project-bullets">
                ${p.highlights.map(item => `<li>${item}</li>`).join('')}
              </ul>
              <div class="badge-row">
                ${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="stack">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="section-eyebrow">Architecture & Tooling</div>
            <h2 class="section-title">Technical Stack</h2>
          </div>
        </div>

        <div class="bento-grid">
          ${skills.map(group => `
            <div class="card">
              <h3 class="skill-card-title">${group.category}</h3>
              <div class="badge-row">
                ${group.items.map(item => `<span class="tech-pill">${item}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <blockquote class="quote-box">
          ${personal.quote}
        </blockquote>
      </div>
    </section>

    <section class="section" id="writing">
      <div class="container">
        <div class="section-head">
          <div>
            <div class="section-eyebrow">Essays & Notes</div>
            <h2 class="section-title">Writing</h2>
          </div>
          <a href="${personal.socials.blog}" target="_blank" rel="noopener" class="nav-link">Medium ↗</a>
        </div>

        <div class="articles-grid">
          ${blog.map(post => {
            const formatted = new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            return `
              <article class="card">
                <div class="article-meta">${formatted} · ${post.readTime}</div>
                <h3 class="article-title"><a href="${post.url}" target="_blank" rel="noopener">${post.title}</a></h3>
                <p class="article-excerpt">${post.excerpt}</p>
                <a href="${post.url}" target="_blank" rel="noopener" class="article-link">Read article ↗</a>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="contact">
      <div class="container">
        <div class="card contact-box">
          <div>
            <div class="section-eyebrow">Contact</div>
            <h2 class="section-title">Let's build resilient systems.</h2>
            <p style="color: var(--text-secondary); margin-top: 8px; max-width: 520px;">
              Reach out for backend architecture, distributed systems, or open-source AI tooling discussions.
              <span style="display: block; margin-top: 6px; font-size: 0.85rem; color: var(--text-muted);">
                ${education.degree} · ${education.institution} (${education.period})
              </span>
            </p>
          </div>
          <div class="contact-links">
            <button type="button" id="copy-email-btn" class="btn btn-primary">${ICONS.mail} ${personal.email}</button>
            <a href="${personal.socials.linkedin}" target="_blank" rel="noopener" class="btn btn-secondary">${ICONS.linkedin} LinkedIn</a>
            <a href="${personal.socials.github}" target="_blank" rel="noopener" class="btn btn-secondary">${ICONS.github} GitHub</a>
          </div>
        </div>
      </div>
    </section>
  `;

  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(personal.email);
        const original = copyBtn.innerHTML;
        copyBtn.textContent = 'Copied email!';
        setTimeout(() => { copyBtn.innerHTML = original; }, 1800);
      } catch {
        window.location.href = personal.socials.email;
      }
    });
  }
}

function handleLegacyHashRoutes() {
  const hash = window.location.hash;
  const map = {
    '#/about': '#stack',
    '#/projects': '#projects',
    '#/blog': '#writing',
    '#/contact': '#contact'
  };
  if (map[hash]) {
    const target = document.querySelector(map[hash]);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolio();
  handleLegacyHashRoutes();

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }
});

window.addEventListener('hashchange', handleLegacyHashRoutes);
