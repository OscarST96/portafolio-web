document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#projects-grid');

  if (grid) {
    grid.innerHTML = projects.map((project, index) => {
      const hasDetail = Boolean(project.description || (project.images && project.images.length));
      const href = hasDetail ? (project.itch || project.link || '#') : (project.link || '#');
      const behavior = `href="${href}"${hasDetail ? ` data-project-index="${index}"` : ''}`;

      let media = `<strong class="project-symbol">${project.symbol}</strong>`;
      if (project.video) {
        media = `<video autoplay muted loop playsinline><source src="${project.video}" type="video/mp4"></video>`;
      } else if (project.cover) {
        media = `<img src="${project.cover}" alt="Portada de ${project.title}" loading="lazy" />`;
      }

      return `<a class="project-card reveal" ${behavior} style="--project-bg:${project.bg};--project-color:${project.color};--project-glow:${project.glow};--x:${project.x};--y:${project.y}">
        <div class="project-visual${project.cover ? ' has-image' : ''}">
          ${media}
          <span class="project-index">0${index + 1}</span>
          <span class="project-type">${project.type}</span>
        </div>
        <div class="project-info"><div><h3>${project.title}</h3><p>${project.tags}</p></div><span class="project-arrow">↗</span></div>
      </a>`;
    }).join('');
  }

  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));
  }

  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) themeToggle.addEventListener('click', () => document.body.classList.toggle('light'));

  const links = [...document.querySelectorAll('.main-nav a')];
  window.addEventListener('scroll', () => {
    const current = [...document.querySelectorAll('main section')].find((section) => section.getBoundingClientRect().top > -180);
    if (current) links.forEach((link) => link.classList.toggle('active', link.hash === `#${current.id}`));
  });
});
