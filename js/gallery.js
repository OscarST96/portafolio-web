document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#gallery-grid');
  const imagesCount = document.querySelector('#images-count');
  const imagesNote = document.querySelector('#images-note');
  const stage = document.querySelector('#video-stage');
  const videoTitle = document.querySelector('#video-title');
  const videoPosition = document.querySelector('#video-position');
  const videosCount = document.querySelector('#videos-count');
  const videosNote = document.querySelector('#videos-note');
  const previousButton = document.querySelector('#prev-video');
  const nextButton = document.querySelector('#next-video');

  const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));

  const pad = (number) => String(number).padStart(2, '0');

  /* ---------- Imágenes: grid de 3 columnas con scroll ---------- */
  if (grid && imagesCount) {
    if (galleryImages.length > 0) {
      grid.innerHTML = galleryImages.map((image, index) => {
        const title = image.title || `RENDER ${pad(index + 1)}`;
        return `<figure class="gallery-item">
          <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt || title)}" loading="lazy" />
          <figcaption>${escapeHtml(title)}</figcaption>
        </figure>`;
      }).join('');
    } else {
      grid.innerHTML = Array.from({ length: 12 }, (_, index) =>
        `<div class="gallery-empty-tile"><b>+</b><span>ESPACIO ${pad(index + 1)}</span></div>`
      ).join('');
    }

    imagesCount.textContent = `${galleryImages.length} ${galleryImages.length === 1 ? 'ARCHIVO' : 'ARCHIVOS'}`;
    if (imagesNote) imagesNote.hidden = galleryImages.length > 0;
  }

  /* ---------- Videos: uno al centro con botones anterior / siguiente ---------- */
  let currentVideo = 0;

  function renderVideo() {
    if (!stage || !videoTitle || !videoPosition) return;

    if (galleryVideos.length === 0) {
      stage.innerHTML = '<div class="video-empty"><b>▶</b><span>AÑADE TUS VIDEOS EN assets/videos/</span></div>';
      videoTitle.textContent = 'SIN VIDEOS TODAVÍA';
      videoPosition.textContent = '00 / 00';
      if (previousButton) previousButton.disabled = true;
      if (nextButton) nextButton.disabled = true;
      return;
    }

    const video = galleryVideos[currentVideo];
    const poster = video.poster ? ` poster="${escapeHtml(video.poster)}"` : '';
    stage.innerHTML = `<video src="${escapeHtml(video.src)}"${poster} controls playsinline preload="metadata"></video>`;

    videoTitle.textContent = video.title || `VIDEO ${pad(currentVideo + 1)}`;
    videoPosition.textContent = `${pad(currentVideo + 1)} / ${pad(galleryVideos.length)}`;

    const onlyOne = galleryVideos.length < 2;
    if (previousButton) previousButton.disabled = onlyOne;
    if (nextButton) nextButton.disabled = onlyOne;
  }

  function changeVideo(direction) {
    if (galleryVideos.length === 0) return;
    currentVideo = (currentVideo + direction + galleryVideos.length) % galleryVideos.length;
    renderVideo();
  }

  if (videosCount) {
    videosCount.textContent = `${galleryVideos.length} ${galleryVideos.length === 1 ? 'ARCHIVO' : 'ARCHIVOS'}`;
  }
  if (videosNote) videosNote.hidden = galleryVideos.length > 0;

  previousButton?.addEventListener('click', () => changeVideo(-1));
  nextButton?.addEventListener('click', () => changeVideo(1));

  renderVideo();
});
