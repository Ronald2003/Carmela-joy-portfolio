import { iconArrowLeft, iconArrowRight, iconClose, iconDownload, iconExternal } from './icons.js';

let lightboxState = { items: [], index: 0 };

function getLightboxEls() {
  return {
    dialog: document.getElementById('lightbox'),
    img: document.getElementById('lightbox-img'),
    caption: document.getElementById('lightbox-caption'),
    closeBtn: document.getElementById('lightbox-close'),
    prevBtn: document.getElementById('lightbox-prev'),
    nextBtn: document.getElementById('lightbox-next'),
  };
}

function renderLightboxItem() {
  const { img, caption, prevBtn, nextBtn } = getLightboxEls();
  const current = lightboxState.items[lightboxState.index];
  if (!current) return;

  img.src = current.src;
  img.alt = current.alt || '';
  const total = lightboxState.items.length;
  caption.textContent = total > 1 ? `${lightboxState.index + 1} / ${total} · ${current.alt || ''}` : current.alt || '';

  const showNav = total > 1;
  prevBtn.hidden = !showNav;
  nextBtn.hidden = !showNav;
}

export function openLightbox(items, index = 0) {
  const { dialog } = getLightboxEls();
  if (!dialog || !items.length) return;
  lightboxState = { items, index };
  renderLightboxItem();
  if (!dialog.open) {
    dialog.showModal();
  }
}

export function initLightbox() {
  const { dialog, closeBtn, prevBtn, nextBtn } = getLightboxEls();
  if (!dialog) return;

  closeBtn.replaceChildren(iconClose());
  prevBtn.replaceChildren(iconArrowLeft());
  nextBtn.replaceChildren(iconArrowRight());

  closeBtn.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  prevBtn.addEventListener('click', () => {
    if (lightboxState.items.length < 2) return;
    lightboxState.index = (lightboxState.index - 1 + lightboxState.items.length) % lightboxState.items.length;
    renderLightboxItem();
  });

  nextBtn.addEventListener('click', () => {
    if (lightboxState.items.length < 2) return;
    lightboxState.index = (lightboxState.index + 1) % lightboxState.items.length;
    renderLightboxItem();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' && lightboxState.items.length > 1) {
      prevBtn.click();
    } else if (event.key === 'ArrowRight' && lightboxState.items.length > 1) {
      nextBtn.click();
    }
  });
}

function buildCarouselViewer(items, { stageClass = '', thumbClass = '', useDots = true, useThumbs = true } = {}) {
  const frame = document.createElement('div');
  frame.className = 'viewer-frame';
  frame.tabIndex = 0;

  const stage = document.createElement('div');
  stage.className = `viewer-stage ${stageClass}`.trim();

  const img = document.createElement('img');
  img.className = 'viewer-img';
  img.loading = 'eager';

  const counter = document.createElement('span');
  counter.className = 'viewer-counter';

  stage.append(img, counter);

  let current = 0;
  let prevBtn = null;
  let nextBtn = null;
  const dots = [];
  const thumbs = [];

  if (items.length > 1) {
    prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'viewer-nav-btn viewer-nav-btn--prev';
    prevBtn.setAttribute('aria-label', 'Previous slide or photo');
    prevBtn.appendChild(iconArrowLeft());

    nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'viewer-nav-btn viewer-nav-btn--next';
    nextBtn.setAttribute('aria-label', 'Next slide or photo');
    nextBtn.appendChild(iconArrowRight());

    stage.append(prevBtn, nextBtn);
  }

  frame.appendChild(stage);

  if (items.length > 1 && useDots) {
    const dotsRow = document.createElement('div');
    dotsRow.className = 'viewer-dots';
    items.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'viewer-dot';
      dot.setAttribute('aria-label', `Go to item ${idx + 1}`);
      dot.addEventListener('click', () => show(idx));
      dots.push(dot);
      dotsRow.appendChild(dot);
    });
    frame.appendChild(dotsRow);
  }

  if (items.length > 1 && useThumbs) {
    const thumbsRow = document.createElement('div');
    thumbsRow.className = 'viewer-thumbs';
    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `viewer-thumb ${thumbClass}`.trim();
      btn.setAttribute('aria-label', `Select item ${idx + 1}`);
      const tImg = document.createElement('img');
      tImg.src = item.src;
      tImg.alt = '';
      tImg.loading = 'lazy';
      btn.appendChild(tImg);
      btn.addEventListener('click', () => show(idx));
      thumbs.push(btn);
      thumbsRow.appendChild(btn);
    });
    frame.appendChild(thumbsRow);
  }

  function show(index) {
    current = (index + items.length) % items.length;
    const item = items[current];
    img.src = item.src;
    img.alt = item.alt || '';
    counter.textContent = `${current + 1} / ${items.length}`;
    counter.hidden = items.length <= 1;

    dots.forEach((dot, idx) => dot.classList.toggle('is-active', idx === current));
    thumbs.forEach((thumb, idx) => thumb.classList.toggle('is-active', idx === current));
  }

  img.addEventListener('click', () => openLightbox(items, current));

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => show(current - 1));
    nextBtn.addEventListener('click', () => show(current + 1));
    frame.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') show(current - 1);
      if (event.key === 'ArrowRight') show(current + 1);
    });

    let touchStartX = null;
    stage.addEventListener(
      'touchstart',
      (event) => {
        touchStartX = event.touches[0]?.clientX ?? null;
      },
      { passive: true }
    );
    stage.addEventListener(
      'touchend',
      (event) => {
        if (touchStartX === null) return;
        const endX = event.changedTouches[0]?.clientX ?? touchStartX;
        const delta = endX - touchStartX;
        touchStartX = null;
        if (Math.abs(delta) > 40) {
          show(delta > 0 ? current - 1 : current + 1);
        }
      },
      { passive: true }
    );
  }

  show(0);
  return frame;
}

function createActionLink(href, label, variant = 'btn--soft', iconFn = iconExternal, download = false) {
  const link = document.createElement('a');
  link.className = `btn ${variant}`;
  link.href = href;
  if (download) {
    link.setAttribute('download', '');
  } else {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  link.textContent = label;
  link.appendChild(iconFn());
  return link;
}

export function renderActivityMedia(activity) {
  const stack = document.createElement('div');
  stack.className = 'media-stack';
  const { media } = activity;

  if (media.type === 'gallery') {
    const stageClass = media.contain ? 'viewer-stage--contain' : '';
    stack.appendChild(buildCarouselViewer(media.items, { stageClass }));
    return stack;
  }

  if (media.type === 'gallery-prompt') {
    stack.appendChild(buildCarouselViewer(media.items, { stageClass: 'viewer-stage--contain' }));
    if (media.prompt) {
      const promptCard = document.createElement('div');
      promptCard.className = 'prompt-card';
      const label = document.createElement('span');
      label.className = 'pill-tag';
      label.textContent = 'AI Image Prompt';
      const body = document.createElement('p');
      body.className = 'prompt-card__body';
      body.textContent = media.prompt;
      promptCard.append(label, body);
      stack.appendChild(promptCard);
    }
    return stack;
  }

  if (media.type === 'local-video') {
    const videoCard = document.createElement('div');
    videoCard.className = 'drive-card local-video-card';

    const video = document.createElement('video');
    video.className = 'local-video';
    video.controls = true;
    video.preload = 'metadata';
    if (media.posterSrc) video.poster = media.posterSrc;

    const source = document.createElement('source');
    source.src = media.videoSrc;
    source.type = 'video/mp4';
    video.appendChild(source);

    video.addEventListener('play', () => {
      const bgMusic = document.getElementById('bg-music');
      if (bgMusic && !bgMusic.paused) bgMusic.pause();
    });

    const bar = document.createElement('div');
    bar.className = 'drive-bar';
    const tag = document.createElement('span');
    tag.className = 'pill-tag';
    tag.textContent = media.tag || 'Advocacy Video';
    bar.append(tag, createActionLink(media.videoSrc, 'Download Video (.mp4)', 'btn--soft', iconDownload, true));

    videoCard.append(video, bar);
    stack.appendChild(videoCard);

    if (Array.isArray(media.items) && media.items.length) {
      stack.appendChild(buildCarouselViewer(media.items, { stageClass: 'viewer-stage--contain' }));
    }
    return stack;
  }

  if (media.type === 'lesson-plan') {
    if (Array.isArray(media.items) && media.items.length) {
      stack.appendChild(
        buildCarouselViewer(media.items, {
          stageClass: 'viewer-stage--doc',
          useDots: false,
          useThumbs: false,
        })
      );
    }

    if (media.docxUrl) {
      const actionsCard = document.createElement('div');
      actionsCard.className = 'viewer-actions-card';
      const label = document.createElement('span');
      label.className = 'pill-tag';
      label.textContent = '4As Cookery Lesson Plan';
      const buttons = document.createElement('div');
      buttons.className = 'viewer-actions-buttons';
      buttons.appendChild(createActionLink(media.docxUrl, 'Download Lesson Plan (.docx)', 'btn--accent', iconDownload, true));
      actionsCard.append(label, buttons);
      stack.appendChild(actionsCard);
    }

    if (media.lessonPlan) {
      stack.appendChild(buildLessonPlanCard(media.lessonPlan));
    }
    return stack;
  }

  if (media.type === 'web-app') {
    const appCard = document.createElement('div');
    appCard.className = 'drive-card';

    const iframe = document.createElement('iframe');
    iframe.className = 'drive-iframe';
    iframe.src = media.appUrl;
    iframe.title = `${activity.title} web application`;
    iframe.loading = 'lazy';

    const bar = document.createElement('div');
    bar.className = 'drive-bar';
    const tag = document.createElement('span');
    tag.className = 'pill-tag';
    tag.textContent = media.tag || 'Web Application';

    const buttons = document.createElement('div');
    buttons.className = 'viewer-actions-buttons';
    buttons.appendChild(createActionLink(media.appUrl, 'Open Application', 'btn--accent'));

    bar.append(tag, buttons);
    appCard.append(iframe, bar);
    stack.appendChild(appCard);
    return stack;
  }

  if (media.type === 'google-slides') {
    const slidesCard = document.createElement('div');
    slidesCard.className = 'drive-card';

    const iframe = document.createElement('iframe');
    iframe.className = 'drive-iframe';
    iframe.src = media.embedUrl;
    iframe.title = `${activity.title} slides preview`;
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';

    const bar = document.createElement('div');
    bar.className = 'drive-bar';
    const tag = document.createElement('span');
    tag.className = 'pill-tag';
    tag.textContent = 'Gamma Deck · Google Slides';

    const buttons = document.createElement('div');
    buttons.className = 'viewer-actions-buttons';
    buttons.appendChild(createActionLink(media.slidesUrl, 'Open in Google Slides', 'btn--accent'));
    if (media.pptxUrl) {
      buttons.appendChild(createActionLink(media.pptxUrl, 'Download (.pptx)', 'btn--soft', iconDownload, true));
    }

    bar.append(tag, buttons);
    slidesCard.append(iframe, bar);
    stack.appendChild(slidesCard);
    return stack;
  }

  if (media.type === 'slides-outline') {
    if (Array.isArray(media.items) && media.items.length) {
      stack.appendChild(
        buildCarouselViewer(media.items, {
          stageClass: 'viewer-stage--slide',
          useDots: false,
          useThumbs: false,
        })
      );
    }

    const actionsCard = document.createElement('div');
    actionsCard.className = 'viewer-actions-card';
    const label = document.createElement('span');
    label.className = 'pill-tag';
    label.textContent = `Gamma Deck · ${media.slides.length} Slides`;
    const buttons = document.createElement('div');
    buttons.className = 'viewer-actions-buttons';
    buttons.appendChild(createActionLink(media.pptxUrl, 'Download (.pptx)', 'btn--accent', iconDownload, true));
    actionsCard.append(label, buttons);
    stack.appendChild(actionsCard);

    if (Array.isArray(media.slides) && media.slides.length) {
      stack.appendChild(buildSlidesOutlineCard(media.slides));
    }
    return stack;
  }

  if (media.type === 'slides') {
    stack.appendChild(
      buildCarouselViewer(media.slides, {
        stageClass: 'viewer-stage--slide',
        useDots: true,
        useThumbs: true,
      })
    );

    const actionsCard = document.createElement('div');
    actionsCard.className = 'viewer-actions-card';
    const label = document.createElement('span');
    label.className = 'pill-tag';
    label.textContent = `PowerPoint Deck · ${media.slides.length} Slides`;

    const buttons = document.createElement('div');
    buttons.className = 'viewer-actions-buttons';
    if (media.googleSlidesUrl) {
      buttons.appendChild(createActionLink(media.googleSlidesUrl, 'Open in Google Slides', 'btn--accent'));
    }
    buttons.appendChild(createActionLink(media.pptxUrl, 'Download (.pptx)', 'btn--soft', iconDownload, true));

    actionsCard.append(label, buttons);
    stack.appendChild(actionsCard);
    return stack;
  }

  if (media.type === 'pdf') {
    stack.appendChild(
      buildCarouselViewer(media.pages, {
        stageClass: 'viewer-stage--doc',
        thumbClass: 'viewer-thumb--doc',
        useDots: true,
        useThumbs: true,
      })
    );

    const actionsCard = document.createElement('div');
    actionsCard.className = 'viewer-actions-card';
    const label = document.createElement('span');
    label.className = 'pill-tag';
    label.textContent = `Lesson Plan · ${media.pages.length} Pages`;

    const buttons = document.createElement('div');
    buttons.className = 'viewer-actions-buttons';
    buttons.appendChild(createActionLink(media.pdfUrl, 'Open Full PDF', 'btn--accent'));
    buttons.appendChild(createActionLink(media.pdfUrl, 'Download PDF', 'btn--soft', iconDownload, true));

    actionsCard.append(label, buttons);
    stack.appendChild(actionsCard);
    return stack;
  }

  if (media.type === 'drive-video' || media.type === 'drive-video-with-photo') {
    const driveCard = document.createElement('div');
    driveCard.className = 'drive-card';

    const iframe = document.createElement('iframe');
    iframe.className = 'drive-iframe';
    iframe.src = `https://drive.google.com/file/d/${media.driveId}/preview`;
    iframe.title = `${activity.title} video preview`;
    iframe.allow = 'autoplay; fullscreen';
    iframe.allowFullscreen = true;

    const bar = document.createElement('div');
    bar.className = 'drive-bar';
    const tag = document.createElement('span');
    tag.className = 'pill-tag';
    tag.textContent = media.tag;
    bar.append(tag, createActionLink(media.driveUrl, 'Open in Google Drive', 'btn--soft'));

    driveCard.append(iframe, bar);
    stack.appendChild(driveCard);

    if (media.photo) {
      stack.appendChild(buildCarouselViewer([media.photo], { useDots: false, useThumbs: false }));
    }
    return stack;
  }

  if (media.type === 'link') {
    const card = document.createElement('div');
    card.className = 'link-showcase';

    const tag = document.createElement('span');
    tag.className = 'pill-tag';
    tag.textContent = media.tag;

    const title = document.createElement('h2');
    title.className = 'course-title';
    title.textContent = media.linkTitle;

    const urlBox = document.createElement('p');
    urlBox.className = 'link-showcase__url';
    urlBox.textContent = media.url;

    card.append(tag, title, urlBox, createActionLink(media.url, media.buttonLabel, 'btn--dark'));
    stack.appendChild(card);
    return stack;
  }

  // Pending attachment card (e.g. Activity 09 Certificate)
  const pending = document.createElement('div');
  pending.className = 'link-showcase';

  const tag = document.createElement('span');
  tag.className = 'pill-tag';
  tag.textContent = media.tag || 'Pending';

  const heading = document.createElement('h2');
  heading.className = 'course-title';
  heading.textContent = media.heading;

  const note = document.createElement('p');
  note.className = 'hero-intro';
  note.textContent = media.note;

  pending.append(tag, heading, note);
  stack.appendChild(pending);
  return stack;
}

function makeEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildLessonPlanCard(lp) {
  const card = makeEl('section', 'lp-doc-card');
  card.setAttribute('aria-label', 'Formatted 4As Lesson Plan');

  card.append(
    makeEl('span', 'pill-tag', 'Complete 4As Document'),
    makeEl('h2', 'lp-doc-card__title', lp.header),
    makeEl('p', 'lp-doc-card__sub', lp.sub)
  );

  const metaGrid = makeEl('div', 'lp-meta-grid');
  for (const row of lp.meta) {
    const cell = makeEl('div', 'lp-meta-item');
    cell.append(makeEl('strong', '', `${row.label}: `), document.createTextNode(row.value));
    metaGrid.appendChild(cell);
  }
  card.appendChild(metaGrid);

  const objSec = makeEl('div', 'lp-section');
  objSec.append(makeEl('h3', 'lp-section__head', 'I. Objectives'), makeEl('p', '', lp.objectivesIntro));
  const objList = makeEl('ul', 'lp-list');
  for (const obj of lp.objectives) {
    const li = makeEl('li');
    li.append(makeEl('strong', '', `${obj.label}: `), document.createTextNode(obj.text));
    objList.appendChild(li);
  }
  objSec.appendChild(objList);
  card.appendChild(objSec);

  const subSec = makeEl('div', 'lp-section');
  subSec.appendChild(makeEl('h3', 'lp-section__head', 'II. Subject Matter'));
  const subList = makeEl('ul', 'lp-list');
  for (const item of lp.subjectMatter) {
    const li = makeEl('li');
    li.append(makeEl('strong', '', `${item.label}: `), document.createTextNode(item.value));
    subList.appendChild(li);
  }
  subSec.appendChild(subList);
  card.appendChild(subSec);

  const procSec = makeEl('div', 'lp-section');
  procSec.appendChild(makeEl('h3', 'lp-section__head', 'III. Procedures (4As)'));
  for (const proc of lp.procedures) {
    procSec.appendChild(makeEl('h4', 'lp-phase-head', proc.phase));
    const list = makeEl('ul', 'lp-list');
    for (const line of proc.items) {
      list.appendChild(makeEl('li', '', line));
    }
    procSec.appendChild(list);
  }
  card.appendChild(procSec);

  const rubSec = makeEl('div', 'lp-section');
  rubSec.append(makeEl('h3', 'lp-section__head', 'IV. Evaluation Rubric'), makeEl('p', '', lp.rubricIntro));
  const tableWrap = makeEl('div', 'lp-table-scroll');
  const table = makeEl('table', 'lp-rubric-table');
  const thead = makeEl('thead');
  const headTr = makeEl('tr');
  ['Criteria', '5 — Exemplary', '3 — Satisfactory', '1 — Needs Improvement'].forEach((h) => {
    headTr.appendChild(makeEl('th', '', h));
  });
  thead.appendChild(headTr);
  const tbody = makeEl('tbody');
  for (const r of lp.rubric) {
    const tr = makeEl('tr');
    tr.append(
      makeEl('td', '', r.criteria),
      makeEl('td', '', r.exemplary),
      makeEl('td', '', r.satisfactory),
      makeEl('td', '', r.needsImprovement)
    );
    tbody.appendChild(tr);
  }
  table.append(thead, tbody);
  tableWrap.appendChild(table);
  rubSec.appendChild(tableWrap);
  card.appendChild(rubSec);

  const assignSec = makeEl('div', 'lp-section');
  assignSec.appendChild(makeEl('h3', 'lp-section__head', 'V. Assignment'));
  const assignList = makeEl('ul', 'lp-list');
  for (const a of lp.assignment) assignList.appendChild(makeEl('li', '', a));
  assignSec.appendChild(assignList);
  card.appendChild(assignSec);

  const refSec = makeEl('div', 'lp-section');
  refSec.appendChild(makeEl('h3', 'lp-section__head', 'VI. References & Curriculum Sources'));
  const refList = makeEl('ul', 'lp-list');
  for (const r of lp.references) refList.appendChild(makeEl('li', '', r));
  refSec.appendChild(refList);
  card.appendChild(refSec);

  return card;
}

function buildSlidesOutlineCard(slides) {
  const wrap = makeEl('section', 'lp-doc-card');
  wrap.setAttribute('aria-label', '10-Slide Deck Content Outline');
  wrap.append(
    makeEl('span', 'pill-tag', `Slide-by-Slide Content · ${slides.length} Slides`),
    makeEl('h2', 'lp-doc-card__title', 'Mise en Place & Fresh Cold Appetizers')
  );

  const grid = makeEl('div', 'deck-outline-grid');
  for (const s of slides) {
    const card = makeEl('article', 'deck-slide-card');
    const top = makeEl('div', 'deck-slide-card__top');
    top.append(makeEl('span', '', `Slide ${s.num}`), makeEl('span', '', s.eyebrow));
    card.append(top, makeEl('h3', 'deck-slide-card__title', s.title));
    const list = makeEl('ul', 'deck-slide-card__points');
    for (const pt of s.points) list.appendChild(makeEl('li', '', pt));
    card.appendChild(list);
    grid.appendChild(card);
  }
  wrap.appendChild(grid);
  return wrap;
}
