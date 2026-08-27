const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => nav.classList.toggle('open'));

const slides = [...document.querySelectorAll('.slide')];
let currentSlide = 0;
const showSlide = (index) => {
  if (!slides.length) return;
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
};
document.querySelector('[data-next]')?.addEventListener('click', () => showSlide(currentSlide + 1));
document.querySelector('[data-prev]')?.addEventListener('click', () => showSlide(currentSlide - 1));
if (slides.length) setInterval(() => showSlide(currentSlide + 1), 6000);

const storedProjects = localStorage.getItem('bvsProjects');
const storedMembers = localStorage.getItem('bvsMembers');
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
const projectHindi = {
  'Udaan Learning Centre': ['Udaan Learning Centre', 'Education', 'After-school learning and digital literacy for local children.'],
  'Harit Bagrana': ['Harit Bagrana', 'Environment', 'Native tree plantation led by young local volunteers.'],
  'Swasthya Sathi': ['Swasthya Sathi', 'Healthcare', 'Regular health camps, screenings and essential medicines.'],
  'Kaushal Sakhi': ['Kaushal Sakhi', 'Livelihood', 'Skills training and micro-enterprise support for families.']
};
const roleHindi = { President: 'President', 'Vice President': 'Vice President', Secretary: 'Secretary', Treasurer: 'Treasurer', 'Project Lead': 'Project Lead', 'Education Lead': 'Education Lead', 'Community Lead': 'Community Lead', 'Volunteer Lead': 'Volunteer Lead' };
const projectMarkup = (project) => { const translated = projectHindi[project.title] || [project.title, project.category, project.description]; return `<article class="work-card"><div class="work-image"><img src="${escapeHtml(project.image)}" alt="${escapeHtml(translated[0])}"><span class="work-tag">${escapeHtml(translated[1])}</span></div><div class="work-body"><h3>${escapeHtml(translated[0])}</h3><p>${escapeHtml(translated[2])}</p><div class="metrics"><div><strong>₹${escapeHtml(project.approved)}</strong><span>स्वीकृत बजट</span></div><div><strong>₹${escapeHtml(project.spent)}</strong><span>अब तक खर्च</span></div><div><strong>${escapeHtml(project.impact)}</strong><span>प्रभाव</span></div></div></div></article>`; };
const memberMarkup = (member) => `<article class="member"><img src="${escapeHtml(member.image)}" alt="${escapeHtml(member.name)}"><div class="member-info"><h3>${escapeHtml(member.name)}</h3><p>${escapeHtml(roleHindi[member.role] || member.role)}</p></div></article>`;
if (storedProjects) {
  try { document.querySelectorAll('.work-grid').forEach((grid) => { grid.innerHTML = JSON.parse(storedProjects).map(projectMarkup).join(''); }); } catch (error) { console.warn('Saved projects could not be loaded.', error); }
}
if (storedMembers) {
  try { document.querySelectorAll('.member-grid').forEach((grid) => { grid.innerHTML = JSON.parse(storedMembers).map(memberMarkup).join(''); }); } catch (error) { console.warn('Saved members could not be loaded.', error); }
}
try {
  const siteSettings = JSON.parse(localStorage.getItem('bvsSettings') || '{}');
  if (siteSettings.phone) document.querySelectorAll('a[href^="tel:"]').forEach((link) => { link.href = `tel:${siteSettings.phone}`; link.textContent = link.classList.contains('header-call') ? 'Call us ↗' : `Contact No. - ${siteSettings.phone}`; });
} catch (error) { console.warn('Saved site settings could not be loaded.', error); }

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = sectionLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
if (sections.length) {
  const updateActiveSection = () => {
    let currentSection = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 150) currentSection = section;
    });
    sectionLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${currentSection.id}`));
  };
  sectionLinks.forEach((link) => link.addEventListener('click', updateActiveSection));
  window.addEventListener('scroll', updateActiveSection, { passive: true });
  updateActiveSection();
}

const contactForm = document.querySelector('#contact-form');
const status = document.querySelector('.form-status');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  status.textContent = 'Thank you. Your message has been received by our team.';
  status.style.display = 'block';
  contactForm.reset();
});
