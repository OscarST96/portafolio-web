document.addEventListener('DOMContentLoaded', () => {
  const modal = document.querySelector('#project-modal');
  const modalBody = document.querySelector('#project-modal-body');
  const closeButton = document.querySelector('#project-modal-close');
  if (!modal || !modalBody) return;

  let lastFocused = null;

  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  function buildLinks(project) {
    const links = [
      { label: 'Ver en itch.io', url: project.itch, primary: true },
      { label: 'GitHub', url: project.github },
      { label: 'Sketchfab', url: project.sketchfab }
    ].filter((link) => link.url);

    if (links.length === 0) return '';

    return `<div class="project-modal-links">${links.map((link) =>
      `<a class="button${link.primary ? ' primary' : ''}" href="${escapeHtml(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)} <b>↗</b></a>`
    ).join('')}</div>`;
  }

  function openProject(index) {
    const project = projects[index];
    if (!project) return;

    const poster = project.poster
      ? `<div class="project-modal-poster"><img src="${escapeHtml(project.poster)}" alt="Portada de ${escapeHtml(project.title)}" /></div>`
      : '';

    const gallery = (project.images || []).map((image, imageIndex) =>
      `<a href="${escapeHtml(image)}" target="_blank" rel="noreferrer" aria-label="Abrir imagen ${imageIndex + 1} de ${escapeHtml(project.title)}">
        <img src="${escapeHtml(image)}" alt="${escapeHtml(project.title)} — imagen ${imageIndex + 1}" loading="lazy" />
      </a>`
    ).join('');

    modalBody.innerHTML = `
      <div class="project-modal-top${project.poster ? '' : ' no-poster'}">
        ${poster}
        <div class="project-modal-copy">
          <p class="eyebrow">${escapeHtml(project.type)}</p>
          <h3 id="project-modal-title">${escapeHtml(project.title)}</h3>
          ${project.description ? `<p>${escapeHtml(project.description)}</p>` : ''}
          ${buildLinks(project)}
        </div>
      </div>
      ${gallery ? `<div class="project-modal-gallery">${gallery}</div>` : ''}
    `;

    lastFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeButton?.focus();
  }

  function closeProject() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalBody.innerHTML = '';
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  }

  document.addEventListener('click', (event) => {
    const card = event.target.closest('[data-project-index]');
    if (card) {
      event.preventDefault();
      openProject(Number(card.dataset.projectIndex));
      return;
    }

    if (event.target.closest('[data-close-modal]') || event.target.closest('#project-modal-close')) {
      closeProject();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('open')) closeProject();
  });
});
