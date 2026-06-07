/**
 * renderer.js
 * -----------
 * Reads from DATA (data.js) and builds DOM for:
 *   - Skills grid (#skillsGrid)
 *   - Experience list (#expGrid)
 *   - Projects grid (#projectsGrid)
 *   - Research card (#researchContainer)
 *   - Contact links (#contactLinks)
 *   - Status list (#statusList)
 *
 * Each render function is self-contained and can be called
 * independently if you add dynamic filtering later.
 */

/* ── Skills ─────────────────────────────────────────── */
function renderSkills() {
  const container = document.getElementById('skillsGrid');
  if (!container) return;

  DATA.skills.forEach(({ category, tags }) => {
    const cat = createElement('div', { className: 'skill-cat' });

    const label = createElement('div', {
      className: 'skill-cat-name',
      text: category,
    });

    const tagWrap = createElement('div', { className: 'skill-tags' });
    tags.forEach((tag) => {
      tagWrap.appendChild(createElement('span', { className: 'skill-tag', text: tag }));
    });

    cat.appendChild(label);
    cat.appendChild(tagWrap);
    container.appendChild(cat);
  });
}

/* ── Experience ──────────────────────────────────────── */
function renderExperience() {
  const container = document.getElementById('expGrid');
  if (!container) return;

  DATA.experience.forEach((job) => {
    const item = createElement('div', { className: 'exp-item fade-up' });

    // Meta column
    const meta = createElement('div', { className: 'exp-meta' });
    meta.appendChild(createElement('div', { className: 'exp-role',    text: job.role }));
    meta.appendChild(createElement('div', { className: 'exp-company', text: job.company }));
    meta.appendChild(createElement('div', { className: 'exp-period',  text: job.period }));

    // Body column
    const body = createElement('div', { className: 'exp-body' });
    const ul   = createElement('ul');

    job.bullets.forEach((b) => {
      ul.appendChild(createElement('li', { text: b }));
    });

    const tagWrap = createElement('div', { className: 'exp-tags' });
    job.tags.forEach((t) => {
      tagWrap.appendChild(createElement('span', { className: 'exp-tag', text: t }));
    });

    body.appendChild(ul);
    body.appendChild(tagWrap);

    item.appendChild(meta);
    item.appendChild(body);
    container.appendChild(item);
  });
}

/* ── Projects ────────────────────────────────────────── */
function renderProjects() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  DATA.projects.forEach((project) => {
    // Placeholder card
    if (project.placeholder) {
      const card = createElement('div', {
        className: 'project-card project-card--placeholder fade-up',
      });
      card.innerHTML = `
        <div class="placeholder-plus">+</div>
        <p>More projects</p>
        <p style="font-size:9px">[ Add from GitHub ]</p>
        <a href="https://github.com/Vishal-Bhat-1" target="_blank">
          github.com/Vishal-Bhat-1 ↗
        </a>
      `;
      container.appendChild(card);
      return;
    }

    const card = createElement('div', { className: 'project-card fade-up' });

    // Badge
    card.appendChild(createElement('div', {
      className: `project-badge ${project.badgeClass}`,
      text: project.badge,
    }));

    // Title
    card.appendChild(createElement('div', {
      className: 'project-title',
      text: project.title,
    }));

    // Visual: image, placeholder, or wordle board
    if (project.wordle) {
      card.appendChild(buildWordlePreview());
    } else if (project.image) {
      const img = createElement('img', {
        className: 'project-img',
        attrs: { src: project.image, alt: project.title, loading: 'lazy' },
      });
      card.appendChild(img);
    } else if (project.imagePlaceholder) {
      card.appendChild(buildImgPlaceholder());
    }

    // Description
    card.appendChild(createElement('p', {
      className: 'project-desc',
      text: project.description,
    }));

    // Stack tags
    const stack = createElement('div', { className: 'project-stack' });
    project.stack.forEach((t) => {
      stack.appendChild(createElement('span', { className: 'stack-tag', text: t }));
    });
    card.appendChild(stack);

    // Links
    const links = createElement('div', { className: 'project-links' });
    project.links.forEach((l) => {
      const cls = l.primary
        ? 'project-link project-link--primary'
        : 'project-link';
      const a = createElement('a', {
        className: cls,
        text: l.label,
        attrs: { href: l.href, target: '_blank', rel: 'noopener' },
      });
      links.appendChild(a);
    });
    card.appendChild(links);

    container.appendChild(card);
  });
}

/** CSS wordle board for the Wordle project card */
function buildWordlePreview() {
  const rows = [
    ['C', 'O', 'L', 'O', 'R'],   // green grey grey grey grey
    ['C', 'L', 'E', 'A', 'R'],   // green grey green green grey
    ['C', 'H', 'E', 'A', 'T'],   // all green
  ];

  const colourMap = {
    0: ['green', 'grey', 'grey', 'grey', 'grey'],
    1: ['green', 'grey', 'green', 'green', 'grey'],
    2: ['green', 'green', 'green', 'green', 'green'],
  };

  const board = createElement('div', { className: 'wordle-preview' });

  rows.forEach((letters, ri) => {
    const row = createElement('div', { className: 'wordle-row' });
    letters.forEach((letter, ci) => {
      const colour = colourMap[ri][ci];
      row.appendChild(createElement('div', {
        className: `wordle-tile wordle-tile--${colour}`,
        text: letter,
      }));
    });
    board.appendChild(row);
  });

  return board;
}

/** Generic image placeholder */
function buildImgPlaceholder() {
  const wrap = createElement('div', { className: 'project-img-placeholder' });
  wrap.innerHTML = `
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
         stroke="rgba(232,213,163,0.25)" stroke-width="1.5" stroke-linecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <circle cx="8.5" cy="8.5" r="1.5"/>
      <path d="M21 15l-5-5L5 21"/>
    </svg>
    <span>[ Add screenshot to assets/ ]</span>
    <span class="hint">Update the image path in data.js</span>
  `;
  return wrap;
}

/* ── Research ────────────────────────────────────────── */
function renderResearch() {
  const container = document.getElementById('researchContainer');
  if (!container) return;

  const r    = DATA.research;
  const card = createElement('div', { className: 'research-card fade-up' });

  /* ---- Left body ---- */
  const body = createElement('div', { className: 'research-body' });

  body.appendChild(createElement('div', { className: 'research-conf', text: r.conference }));
  body.appendChild(createElement('h3', { className: 'research-title', text: r.title }));
  body.appendChild(createElement('p',  {
    className: 'research-authors',
    html: r.authors.replace('\n', '<br>'),
  }));
  body.appendChild(createElement('p', { className: 'research-abstract', text: r.abstract }));

  // Metrics
  const metrics = createElement('div', { className: 'research-metrics' });
  r.metrics.forEach(({ num, label }) => {
    const m = createElement('div', { className: 'r-metric' });
    m.appendChild(createElement('span', { className: 'r-metric-num',   text: num   }));
    m.appendChild(createElement('span', { className: 'r-metric-label', text: label }));
    metrics.appendChild(m);
  });
  body.appendChild(metrics);

  // Links
  const links = createElement('div', { className: 'project-links' });
  r.links.forEach((l) => {
    const a = createElement('a', {
      className: l.primary ? 'project-link project-link--primary' : 'project-link',
      text: l.label,
      attrs: { href: l.href, target: '_blank', rel: 'noopener' },
    });
    links.appendChild(a);
  });
  body.appendChild(links);

  /* ---- Right poster ---- */
  const poster = createElement('div', { className: 'research-poster' });
  poster.appendChild(createElement('div', { className: 'poster-label', text: 'Conference Poster' }));
  poster.appendChild(buildPosterMockup());

  card.appendChild(body);
  card.appendChild(poster);
  container.appendChild(card);
}

/** CSS poster mockup illustration */
function buildPosterMockup() {
  return createElement('div', {
    className: 'poster-mockup',
    html: `
      <div class="poster-header-bar">
        Observation–Action Space Alignment in Robotic RL
      </div>
      <div class="poster-row">
        <div class="poster-cell">
          <div class="poster-cell-label">Joint vs Cartesian</div>
          <div class="poster-bar-row">
            <div class="poster-bar poster-bar--low"  title="11% — Joints–Target"></div>
            <div class="poster-bar poster-bar--high" title="73% — EE–Pos–Vel–Target"></div>
          </div>
          <div style="font-family:var(--font-mono);font-size:7px;color:var(--text-dim);margin-top:3px">11% vs 73%</div>
        </div>
        <div class="poster-cell">
          <div class="poster-cell-label">Sufficiency ≠ Learnability</div>
          <div style="height:2px;background:rgba(232,213,163,0.3);border-radius:1px;margin:4px 0"></div>
          <div style="height:2px;background:rgba(232,213,163,0.15);border-radius:1px;margin:3px 0"></div>
          <div style="height:2px;background:rgba(232,213,163,0.07);border-radius:1px"></div>
        </div>
        <div class="poster-cell poster-cell--wide">
          <div class="poster-cell-label">100% Real-World Transfer · 10/10</div>
          <div class="poster-success">
            <div class="poster-dot"></div>
            <span class="poster-success-text">Zero-shot sim→real · 2.2 cm accuracy</span>
          </div>
        </div>
      </div>
      <div class="poster-footer">
        University of Ottawa · Vector Institute · CanAI 2026
      </div>
    `,
  });
}

/* ── Contact links ───────────────────────────────────── */
function renderContact() {
  const linksEl = document.getElementById('contactLinks');
  if (linksEl) {
    DATA.contact.forEach(({ label, value, href }) => {
      const a = createElement('a', {
        className: 'contact-link-item',
        attrs: { href, target: href.startsWith('mailto') || href.startsWith('tel') ? '_self' : '_blank' },
      });

      const info = createElement('div');
      info.appendChild(createElement('div', { className: 'contact-link-label', text: label }));
      info.appendChild(createElement('div', { text: value }));

      a.appendChild(info);
      a.appendChild(createElement('span', { className: 'contact-arrow', text: '↗' }));
      linksEl.appendChild(a);
    });
  }

  const statusEl = document.getElementById('statusList');
  if (statusEl) {
    DATA.status.forEach(({ text, dot }) => {
      const item = createElement('div', { className: 'status-item' });
      item.appendChild(createElement('div', { className: `status-dot status-dot--${dot}` }));
      item.appendChild(createElement('div', { className: 'status-text', text }));
      statusEl.appendChild(item);
    });
  }
}

/* ── Run all renderers ───────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderExperience();
  renderProjects();
  renderResearch();
  renderContact();
});