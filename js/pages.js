import { ACTIVITIES, COURSE, PROFILE, REFLECTION, SNAPSHOTS } from './data.js';
import { iconArrowLeft, iconArrowRight, iconPause, iconPlay } from './icons.js';
import { openLightbox, renderActivityMedia } from './viewers.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function getThumbSrc(activity) {
  const { media } = activity;
  if (!media) return PROFILE.avatar;
  if (media.posterSrc) return media.posterSrc;
  if (Array.isArray(media.items) && media.items.length) return media.items[0].src;
  if (Array.isArray(media.slides) && media.slides.length) return media.slides[0].src;
  return PROFILE.avatar;
}

/* Suterio-inspired Two-Tone Split Page Header */
function buildSectionBanner(eyebrow, title, subtitle = '') {
  const banner = el('section', 'editorial-sheet page-sheet-header');

  const light = el('div', 'page-header-light');
  const back = el('a', 'breadcrumb');
  back.href = '#home';
  back.append(iconArrowLeft(15), document.createTextNode('Back to Home'));

  const h1 = el('h1', '', title);
  light.append(back, h1);
  if (subtitle) {
    light.appendChild(el('p', '', subtitle));
  }

  const accent = el('div', 'page-header-accent');
  accent.setAttribute('aria-hidden', 'true');
  const qc = el('span', 'quarter-circle');
  const tag = el('span', 'page-header-tag', eyebrow);
  accent.append(qc, tag);

  banner.append(light, accent);
  return banner;
}

/* Visual Thumbnail Activity Card */
function buildActivityCard(activity) {
  const card = el('a', 'work-card');
  card.href = `#activity/${activity.id}`;

  const thumb = el('div', 'work-thumb');
  if (activity.media && activity.media.type === 'web-app') {
    thumb.classList.add('work-thumb--plate');
    thumb.append(
      el('span', 'work-thumb-no', activity.id),
      el('span', 'work-thumb-tag', 'Google AI Studio')
    );
  } else {
    const tImg = document.createElement('img');
    tImg.src = getThumbSrc(activity);
    tImg.alt = `${activity.title} preview`;
    tImg.loading = 'lazy';
    tImg.decoding = 'async';
    thumb.appendChild(tImg);
  }
  card.appendChild(thumb);

  const body = el('div', 'work-body');
  const top = el('div', 'work-card-top');
  top.append(
    el('span', 'work-pill', `Activity ${activity.id}`),
    el('span', 'media-badge', activity.mediaLabel)
  );
  body.appendChild(top);
  body.appendChild(el('h3', 'work-card-title', activity.title));

  if (activity.date) {
    body.appendChild(el('p', 'work-card-date', activity.date));
  }
  const summaryText = activity.subtitle || activity.description || '';
  if (summaryText) {
    body.appendChild(el('p', 'work-card-summary', summaryText));
  }

  const foot = el('div', 'work-footer');
  foot.append(el('span', 'text-link', 'Open Activity →'), el('span', 'work-folio', `Page ${activity.id}`));

  body.appendChild(foot);
  card.appendChild(body);
  return card;
}

export function renderHomePage({ musicState, onToggleMusic }) {
  const view = el('div', 'page-view');

  // 1. Asymmetric 2-Column Magazine Cover Hero
  const hero = el('section', 'editorial-sheet cover-hero');
  const heroGrid = el('div', 'cover-hero__grid');

  const copyCol = el('div', 'cover-hero__copy');
  const metaRow = el('div', 'cover-meta-row');
  metaRow.append(
    el('span', 'aura-meta-tag', PROFILE.courseSection),
    el('span', 'aura-meta-tag', PROFILE.university || 'University of Camarines Norte')
  );

  const h1 = el('h1', 'cover-h1');
  h1.append(
    el('span', 'cover-greeting', 'Hi, I’m'),
    el('span', 'cover-name', PROFILE.firstName === 'Carmela' ? 'Carmela Joy' : PROFILE.fullName),
    el('span', 'cover-role', 'Future Educator · PCK 2')
  );

  const motto = el('blockquote', 'cover-motto');
  motto.appendChild(
    el(
      'p',
      '',
      `“${PROFILE.motto || 'You will never taste the sweetest success if you never experienced the bitterness of sacrifice.'}”`
    )
  );

  const actions = el('div', 'cover-actions');
  const cta = el('a', 'btn btn--dark cover-cta', 'Explore Activities →');
  cta.href = '#activities';

  const musicBtn = el('button', 'music-toggle');
  musicBtn.id = 'music-toggle';
  musicBtn.type = 'button';
  musicBtn.setAttribute('aria-pressed', String(musicState.playing));
  if (musicState.playing) musicBtn.classList.add('is-playing');

  const circle = el('span', 'music-icon-circle');
  circle.setAttribute('aria-hidden', 'true');
  circle.appendChild(musicState.playing ? iconPause() : iconPlay());

  const musicLabel = el(
    'span',
    'music-label',
    `${musicState.playing ? 'Pause' : 'Play'} · ${PROFILE.songTitle}`
  );

  const eq = el('span', 'eq-bars');
  eq.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 4; i += 1) eq.appendChild(el('span', 'eq-bar'));

  musicBtn.append(circle, musicLabel, eq);

  const musicStatus = el('p', 'music-status', musicState.error || '');
  musicStatus.id = 'music-status';
  musicStatus.setAttribute('aria-live', 'polite');

  musicBtn.addEventListener('click', () => onToggleMusic(musicBtn, musicLabel, musicStatus, circle));
  actions.append(cta, musicBtn);

  copyCol.append(metaRow, h1, motto, actions, musicStatus);

  const visualCol = el('div', 'cover-hero__visual');
  const stage = el('div', 'cover-portrait-stage');
  const backplate = el('span', 'cover-backplate');
  backplate.setAttribute('aria-hidden', 'true');
  const qc = el('span', 'quarter-circle cover-stage-qc');
  qc.setAttribute('aria-hidden', 'true');

  const portrait = document.createElement('img');
  portrait.className = 'cover-portrait';
  portrait.src = PROFILE.heroCutout;
  portrait.alt = `${PROFILE.fullName} portrait`;
  portrait.fetchPriority = 'high';
  portrait.decoding = 'async';

  const cornerPill = el('span', 'cover-corner-pill', `${ACTIVITIES.length} Activities · 2026`);
  stage.append(backplate, qc, portrait, cornerPill);
  visualCol.appendChild(stage);

  heroGrid.append(copyCol, visualCol);
  hero.appendChild(heroGrid);
  view.appendChild(hero);

  // 2. 4-Column Horizontal Table of Content Spread
  const tocSheet = el('section', 'editorial-sheet toc-spread');
  const tocHead = el('div', 'toc-spread__head');
  const tocTitleWrap = el('div', 'toc-spread__titlewrap');
  const tocTitle = el('h2', 'toc-title');
  const tocHighlight = el('span', 'title-highlight', 'Table of');
  tocTitle.append(tocHighlight, document.createTextNode(' Content'));
  tocTitleWrap.append(tocTitle, el('p', 'toc-desc', 'Browse the sections of this e-portfolio.'));

  const tocRight = el('div', 'toc-spread__meta');
  const tocQc = el('span', 'quarter-circle toc-head-qc');
  tocQc.setAttribute('aria-hidden', 'true');
  tocRight.append(tocQc, el('span', 'page-folio', 'Page 01'));

  tocHead.append(tocTitleWrap, tocRight);

  const tocItems = [
    { num: '01', title: 'About the Course', sub: 'Technology for Teaching and Learning 1 (PCK 2)', href: '#subject', featured: false },
    { num: '02', title: 'Activities', sub: `All ${ACTIVITIES.length} coursework entries in order`, href: '#activities', featured: false },
    { num: '03', title: 'Reflection', sub: 'Course takeaways and personal reflections', href: '#reflection', featured: true },
    { num: '04', title: 'About the Author', sub: 'Student profile and background', href: '#about', featured: false },
  ];

  const tocGrid = el('div', 'toc-spread__grid');
  for (const item of tocItems) {
    const tile = el('a', `toc-card${item.featured ? ' is-featured' : ''}`);
    tile.href = item.href;
    const topRow = el('div', 'toc-card__top');
    topRow.append(el('span', 'toc-num', item.num), iconArrowRight(16));
    tile.append(topRow, el('strong', 'toc-item__title', item.title), el('p', 'toc-item__sub', item.sub));
    tocGrid.appendChild(tile);
  }

  tocSheet.append(tocHead, tocGrid);
  view.appendChild(tocSheet);

  // 3. Featured Activities (First 3 visual thumbnail cards)
  const works = el('section', 'works-section');
  const head = el('div', 'works-heading');
  const headLeft = el('div');
  headLeft.append(
    el('small', 'works-eyebrow', 'Selected Coursework'),
    el('h2', 'works-title', 'Featured Activities')
  );
  const viewAll = el('a', 'btn btn--outline-rect', `View all ${ACTIVITIES.length} activities →`);
  viewAll.href = '#activities';
  head.append(headLeft, viewAll);

  const workGrid = el('div', 'work-grid');
  for (const act of ACTIVITIES.slice(0, 3)) {
    workGrid.appendChild(buildActivityCard(act));
  }

  works.append(head, workGrid);
  view.appendChild(works);

  return view;
}

export function renderCoursePage() {
  const view = el('div', 'page-view');
  view.appendChild(
    buildSectionBanner('Section 01', COURSE.tabTitle, 'Official PCK 2 course framework behind the portfolio outputs.')
  );

  const grid = el('section', 'course-grid');
  const leftCard = el('div', 'sheet');
  leftCard.append(
    el('span', 'pill-tag', 'Course Details'),
    el('h2', 'course-title', COURSE.title)
  );
  for (const para of COURSE.paragraphs) {
    leftCard.appendChild(el('p', 'course-copy', para));
  }

  const metaList = el('ul', 'course-meta-list');
  for (const row of COURSE.metadata) {
    const li = el('li', 'course-meta-row');
    const icon = el('img', 'course-meta-icon');
    icon.src = row.icon;
    icon.alt = '';
    icon.setAttribute('aria-hidden', 'true');
    li.append(icon, el('span', '', row.text));
    metaList.appendChild(li);
  }
  leftCard.appendChild(metaList);

  const rightCard = el('aside', 'course-summary-card');
  const summaryTop = el('div');
  summaryTop.append(
    el('span', 'mono-index', 'COURSEWORK'),
    el('p', 'course-summary__num', `${ACTIVITIES.length} Entries`),
    el(
      'p',
      'course-summary__label',
      'Hands-on activities, AI-assisted outputs, collaborative tasks, and reflections completed across the semester.'
    )
  );
  const cta = el('a', 'btn btn--dark', 'Explore Activities →');
  cta.href = '#activities';
  rightCard.append(summaryTop, cta);

  grid.append(leftCard, rightCard);
  view.appendChild(grid);
  return view;
}

export function renderActivitiesPage() {
  const view = el('div', 'page-view');
  view.appendChild(
    buildSectionBanner(
      'Section 02',
      'Activities',
      `All ${ACTIVITIES.length} documented coursework outputs and reflections in ${COURSE.title}.`
    )
  );

  const grid = el('section', 'work-grid');
  for (const activity of ACTIVITIES) {
    grid.appendChild(buildActivityCard(activity));
  }
  view.appendChild(grid);
  return view;
}

export function renderActivityDetailPage(id) {
  const index = ACTIVITIES.findIndex((a) => a.id === id);
  const activity = index >= 0 ? ACTIVITIES[index] : ACTIVITIES[0];
  const currentIdx = index >= 0 ? index : 0;

  const view = el('div', 'page-view');

  const topBar = el('div', 'detail-top-bar');
  const backLink = el('a', 'btn btn--soft', '← Back to Activities');
  backLink.href = '#activities';
  topBar.append(backLink, el('span', 'mono-index', `Activity ${activity.id} of ${ACTIVITIES.length}`));
  view.appendChild(topBar);

  const sheet = el('section', 'sheet detail-grid');

  const mediaWrap = renderActivityMedia(activity);

  const info = el('div', 'detail-info');
  const badges = el('div', 'detail-badges');
  badges.appendChild(el('span', 'pill-tag', `Activity ${activity.id}`));
  if (activity.date) {
    badges.appendChild(el('span', 'mono-index', activity.date));
  }

  info.append(
    badges,
    el('h1', 'detail-title', activity.title),
    el('p', 'detail-subtitle', activity.subtitle),
    el('div', 'accent-bar')
  );

  if (activity.description) {
    info.appendChild(el('p', 'detail-body', activity.description));
  }

  sheet.append(mediaWrap, info);
  view.appendChild(sheet);

  const pager = el('nav', 'pager-row');
  pager.setAttribute('aria-label', 'Activity pagination');

  const prev = ACTIVITIES[currentIdx - 1];
  const next = ACTIVITIES[currentIdx + 1];

  if (prev) {
    const prevLink = el('a', 'btn btn--soft', `← Previous: ${prev.title}`);
    prevLink.href = `#activity/${prev.id}`;
    pager.appendChild(prevLink);
  } else {
    pager.appendChild(el('span'));
  }

  if (next) {
    const nextLink = el('a', 'btn btn--dark', `Next: ${next.title} →`);
    nextLink.href = `#activity/${next.id}`;
    pager.appendChild(nextLink);
  }

  view.appendChild(pager);
  return view;
}

export function renderReflectionPage() {
  const view = el('div', 'page-view');
  view.appendChild(
    buildSectionBanner('Section 03', 'Reflection', 'End-of-semester synthesis across eleven PCK 2 tasks.')
  );

  const split = el('section', 'reflection-split');

  const aside = el('aside', 'editorial-sheet reflection-aside-card');
  const pullQuote = el('blockquote', 'reflection-pullquote');
  pullQuote.appendChild(
    el(
      'p',
      '',
      '“AI can provide excellent beginning points and save a lot of time, but it can never replace the creativity, empathy, and professional judgment that only a human instructor can give.”'
    )
  );
  const signMeta = el('div', 'reflection-aside-meta');
  signMeta.append(
    el('p', 'signoff-name', PROFILE.fullName),
    el('p', 'signoff-course', PROFILE.courseSection)
  );
  const actions = el('div', 'viewer-actions-buttons');
  const actBtn = el('a', 'btn btn--soft', 'Explore Activities');
  actBtn.href = '#activities';
  const aboutBtn = el('a', 'btn btn--dark', 'About the Author →');
  aboutBtn.href = '#about';
  actions.append(actBtn, aboutBtn);

  aside.append(
    el('span', 'pill-tag', 'Course Reflection'),
    el('h2', 'course-title', REFLECTION.title),
    pullQuote,
    signMeta,
    actions
  );

  const paper = el('article', 'sheet reflection-paper');
  const body = el('div', 'reflection-body');
  for (const para of REFLECTION.paragraphs) {
    body.appendChild(el('p', '', para));
  }
  paper.appendChild(body);

  split.append(aside, paper);
  view.appendChild(split);
  return view;
}

export function renderAboutPage() {
  const view = el('div', 'page-view');
  view.appendChild(
    buildSectionBanner('Section 04', 'About the Author', 'Student profile, motto, and snapshots.')
  );

  const profileSheet = el('section', 'sheet author-grid');
  const portraitBox = el('div', 'author-portrait-box');
  const img = document.createElement('img');
  img.src = PROFILE.avatar;
  img.alt = `${PROFILE.fullName} portrait`;
  portraitBox.appendChild(img);

  const info = el('div');
  info.append(
    el('span', 'pill-tag', 'Student Profile'),
    el('h2', 'author-name', PROFILE.fullName),
    el('span', 'mono-index', PROFILE.courseSection),
    el('p', 'author-bio', PROFILE.authorBio)
  );
  const viewActs = el('a', 'btn btn--dark', 'View Activities →');
  viewActs.href = '#activities';
  info.appendChild(viewActs);

  profileSheet.append(portraitBox, info);
  view.appendChild(profileSheet);

  if (SNAPSHOTS.length) {
    const snapSheet = el('section', 'sheet');
    snapSheet.append(
      el('span', 'pill-tag', 'Snapshots'),
      el('h2', 'course-title', 'Moments & Portraits')
    );

    const wrap = el('div', 'coverflow-wrap');
    wrap.tabIndex = 0;

    const stage = el('div', 'coverflow-stage');
    const cards = SNAPSHOTS.map((snap, idx) => {
      const btn = el(
        'button',
        `coverflow-card${snap.focusRight ? ' coverflow-card--focus-right' : ''}`
      );
      btn.type = 'button';
      btn.setAttribute('aria-label', `Photo ${idx + 1}: ${snap.alt}`);

      const sImg = document.createElement('img');
      sImg.src = snap.src;
      sImg.alt = snap.alt;
      sImg.loading = 'lazy';
      btn.appendChild(sImg);

      stage.appendChild(btn);
      return btn;
    });

    const prevBtn = el('button', 'coverflow-btn coverflow-btn--prev');
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Previous snapshot');
    prevBtn.appendChild(iconArrowLeft());

    const nextBtn = el('button', 'coverflow-btn coverflow-btn--next');
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Next snapshot');
    nextBtn.appendChild(iconArrowRight());

    stage.append(prevBtn, nextBtn);

    const footer = el('div', 'coverflow-footer');
    const dotsWrap = el('div', 'viewer-dots');
    const dots = SNAPSHOTS.map((_, idx) => {
      const dot = el('button', 'viewer-dot');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Jump to photo ${idx + 1}`);
      dotsWrap.appendChild(dot);
      return dot;
    });
    const counter = el('span', 'mono-index');
    footer.append(dotsWrap, counter);

    let active = 0;
    const total = SNAPSHOTS.length;

    function shortestOffset(idx) {
      let diff = idx - active;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      return diff;
    }

    function updateCoverflow() {
      cards.forEach((card, idx) => {
        const off = shortestOffset(idx);
        const state = Math.abs(off) <= 2 ? String(off) : 'hidden';
        card.dataset.offset = state;
        card.tabIndex = state === 'hidden' ? -1 : 0;
      });
      dots.forEach((dot, idx) => dot.classList.toggle('is-active', idx === active));
      counter.textContent = `${active + 1} / ${total}`;
    }

    function goTo(nextIdx) {
      active = (nextIdx + total) % total;
      updateCoverflow();
    }

    cards.forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (idx === active) {
          openLightbox(SNAPSHOTS, active);
        } else {
          goTo(idx);
        }
      });
    });

    dots.forEach((dot, idx) => dot.addEventListener('click', () => goTo(idx)));
    prevBtn.addEventListener('click', () => goTo(active - 1));
    nextBtn.addEventListener('click', () => goTo(active + 1));

    wrap.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') goTo(active - 1);
      if (event.key === 'ArrowRight') goTo(active + 1);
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
        if (Math.abs(delta) > 36) {
          goTo(delta > 0 ? active - 1 : active + 1);
        }
      },
      { passive: true }
    );

    updateCoverflow();
    wrap.append(stage, footer);
    snapSheet.appendChild(wrap);
    view.appendChild(snapSheet);
  }

  return view;
}
