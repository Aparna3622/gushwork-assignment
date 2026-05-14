const heroSlides = [
  'assets/images/hero-1.svg',
  'assets/images/hero-2.svg',
  'assets/images/hero-3.svg',
  'assets/images/hero-4.svg',
  'assets/images/hero-2.svg',
  'assets/images/hero-3.svg'
];
const processSteps = [
  {
    title: 'High-Grade Raw Material Selection',
    copy: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',
    bullets: ['PE100 grade material', 'Optimal molecular weight distribution', 'Consistent quality control'],
    image: 'assets/images/process-raw.svg'
  },
  {
    title: 'Precision Extrusion',
    copy: 'Advanced extrusion lines shape the polymer with consistent heat and pressure to maintain dimensional stability.',
    bullets: ['Controlled melt flow', 'Dimensional accuracy', 'Continuous extrusion'],
    image: 'assets/images/process-extrusion.svg'
  },
  {
    title: 'Cooling and Calibration',
    copy: 'The cooling stage locks in the profile while preserving surface finish and uniform wall integrity.',
    bullets: ['Vacuum calibration', 'Surface finish consistency', 'Uniform cooling'],
    image: 'assets/images/process-cooling.svg'
  },
  {
    title: 'Sizing and Inspection',
    copy: 'Sizing ensures the finished pipe matches the exact specification demanded by infrastructure applications.',
    bullets: ['Outer diameter verification', 'Roundness checks', 'Gauge validation'],
    image: 'assets/images/process-sizing.svg'
  },
  {
    title: 'Quality Control Checks',
    copy: 'Each batch is evaluated for mechanical strength, appearance, and compliance before it leaves the line.',
    bullets: ['Batch traceability', 'Strength testing', 'Visual inspection'],
    image: 'assets/images/process-quality.svg'
  },
  {
    title: 'Marking and Traceability',
    copy: 'Every pipe is marked with product and batch details for traceability throughout its lifecycle.',
    bullets: ['Batch coding', 'Specification marking', 'Traceability data'],
    image: 'assets/images/process-marking.svg'
  },
  {
    title: 'Cutting and Finishing',
    copy: 'Cutting systems deliver clean, square edges ready for handling, packaging, or installation.',
    bullets: ['Clean edge finish', 'Length accuracy', 'Ready for packaging'],
    image: 'assets/images/process-cutting.svg'
  },
  {
    title: 'Safe Packaging',
    copy: 'The final packaging stage protects the finished product during storage, transport, and delivery.',
    bullets: ['Protective wrapping', 'Damage prevention', 'Dispatch readiness'],
    image: 'assets/images/process-packaging.svg'
  }
];
const state = {
  heroIndex: 0,
  processIndex: 0,
  lastScrollY: window.scrollY,
  stickyVisible: false
};
const els = {
  stickyHeader: document.getElementById('sticky-header'),
  heroImage: document.getElementById('hero-image'),
  zoomPreview: document.getElementById('zoom-preview'),
  zoomImage: document.getElementById('zoom-image'),
  heroPrev: document.getElementById('carousel-prev'),
  heroNext: document.getElementById('carousel-next'),
  thumbnails: Array.from(document.querySelectorAll('.thumbnail')),
  processPrev: document.getElementById('process-prev'),
  processNext: document.getElementById('process-next'),
  processImage: document.getElementById('process-image'),
  processTabs: Array.from(document.querySelectorAll('.process-tab')),
  applicationsTrack: document.getElementById('applications-track'),
  testimonialTrack: document.getElementById('testimonial-track'),
  processCopy: document.querySelector('.process-copy')
};
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  };
}
function announce(message) {
  let live = document.getElementById('live-region');
  if (!live) {
    live = document.createElement('div');
    live.id = 'live-region';
    live.className = 'sr-only';
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);
  }
  live.textContent = message;
}
function setHeroSlide(index) {
  state.heroIndex = (index + heroSlides.length) % heroSlides.length;
  const src = heroSlides[state.heroIndex];
  els.heroImage.src = src;
  els.heroImage.alt = `Product image ${state.heroIndex + 1}`;
  els.zoomImage.src = src;
  els.thumbnails.forEach((thumb, thumbIndex) => {
    thumb.classList.toggle('active', thumbIndex === state.heroIndex);
    thumb.style.backgroundImage = `url('${heroSlides[thumbIndex]}')`;
    thumb.style.backgroundSize = 'cover';
    thumb.style.backgroundPosition = 'center';
  });
  announce(`Image ${state.heroIndex + 1} of ${heroSlides.length}`);
}
function updateStickyHeader() {
  const currentScroll = window.scrollY;
  const showHeader = currentScroll > 180 && currentScroll > state.lastScrollY;
  if (showHeader && !state.stickyVisible) {
    els.stickyHeader.classList.add('is-visible');
    els.stickyHeader.setAttribute('aria-hidden', 'false');
    state.stickyVisible = true;
  }
  if ((!showHeader || currentScroll <= 40) && state.stickyVisible) {
    els.stickyHeader.classList.remove('is-visible');
    els.stickyHeader.setAttribute('aria-hidden', 'true');
    state.stickyVisible = false;
  }
  state.lastScrollY = currentScroll;
}
function updateProcessStep(index) {
  state.processIndex = (index + processSteps.length) % processSteps.length;
  const step = processSteps[state.processIndex];
  els.processImage.src = step.image;
  els.processImage.alt = step.title;
  if (els.processCopy) {
    const heading = els.processCopy.querySelector('h3');
    const paragraph = els.processCopy.querySelector('p');
    const list = els.processCopy.querySelector('.feature-list');
    if (heading) heading.textContent = step.title;
    if (paragraph) paragraph.textContent = step.copy;
    if (list) {
      list.innerHTML = step.bullets.map(item => `<li>${item}</li>`).join('');
    }
  }
  els.processTabs.forEach((tab, tabIndex) => {
    tab.classList.toggle('active', tabIndex === state.processIndex);
  });
  announce(`Process step ${state.processIndex + 1} of ${processSteps.length}`);
}
function bindSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
function bindContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    if (!button) return;
    const original = button.textContent;
    button.textContent = 'Request Sent';
    button.disabled = true;
    setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
    }, 2200);
  });
}
function bindZoom() {
  const media = document.querySelector('.hero-media');
  if (!media) return;
  media.addEventListener('mouseenter', () => {
    els.zoomPreview.classList.add('is-visible');
    els.zoomImage.style.transform = 'scale(1.35)';
  });
  media.addEventListener('mouseleave', () => {
    els.zoomPreview.classList.remove('is-visible');
    els.zoomImage.style.transformOrigin = 'center center';
    els.zoomImage.style.transform = 'scale(1)';
  });
  media.addEventListener('mousemove', event => {
    const rect = media.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    els.zoomImage.style.transformOrigin = `${x}% ${y}%`;
  });
}
function scrollTrack(track, direction) {
  if (!track) return;
  const card = track.querySelector(':scope > *');
  const width = card ? card.getBoundingClientRect().width : 320;
  track.scrollBy({ left: direction * (width + 18), behavior: 'smooth' });
}
function bindTrackButtons() {
  document.querySelectorAll('[data-scroll-target="applications-track"]').forEach(button => {
    button.addEventListener('click', () => {
      scrollTrack(els.applicationsTrack, button.textContent.trim() === '←' ? -1 : 1);
    });
  });
}
function bindWheelScroll() {
  if (els.testimonialTrack) {
    els.testimonialTrack.addEventListener('wheel', event => {
      if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
        event.preventDefault();
        els.testimonialTrack.scrollBy({ left: event.deltaY, behavior: 'smooth' });
      }
    }, { passive: false });
  }
}
function init() {
  setHeroSlide(0);
  updateProcessStep(0);
  bindSmoothAnchors();
  bindContactForm();
  bindZoom();
  bindTrackButtons();
  bindWheelScroll();
  if (els.heroPrev) els.heroPrev.addEventListener('click', () => setHeroSlide(state.heroIndex - 1));
  if (els.heroNext) els.heroNext.addEventListener('click', () => setHeroSlide(state.heroIndex + 1));
  els.thumbnails.forEach((thumb, index) => thumb.addEventListener('click', () => setHeroSlide(index)));
  if (els.processPrev) els.processPrev.addEventListener('click', () => updateProcessStep(state.processIndex - 1));
  if (els.processNext) els.processNext.addEventListener('click', () => updateProcessStep(state.processIndex + 1));
  els.processTabs.forEach(tab => tab.addEventListener('click', () => updateProcessStep(Number(tab.dataset.step))));
  updateStickyHeader();
}
document.addEventListener('DOMContentLoaded', init);
window.addEventListener('scroll', debounce(updateStickyHeader, 18), { passive: true });
window.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') setHeroSlide(state.heroIndex - 1);
  if (event.key === 'ArrowRight') setHeroSlide(state.heroIndex + 1);
});
