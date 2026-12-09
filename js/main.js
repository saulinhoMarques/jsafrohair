document.querySelectorAll('.faq-button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const open = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
});

const filterButtons = document.querySelectorAll('.filter-button');
const galleryItems = document.querySelectorAll('.gallery-item');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    galleryItems.forEach((item) => {
      item.hidden = category !== 'todos' && item.dataset.category !== category;
    });
  });
});

const lightbox = document.querySelector('.lightbox');
const lightboxTitle = document.querySelector('.lightbox-title');
const lightboxImage = document.querySelector('.lightbox-image');
let currentIndex = 0;
const visibleItems = () => [...document.querySelectorAll('.gallery-item')].filter((item) => !item.hidden);

function showLightboxItem(item) {
  const image = item.querySelector('img');
  const title = item.querySelector('span')?.textContent || 'Trabalho da JS Afrohair';

  if (lightboxImage && image) {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
  }
  if (lightboxTitle) lightboxTitle.textContent = title;
}

function openLightbox(item) {
  if (!lightbox) return;
  const items = visibleItems();
  currentIndex = Math.max(0, items.indexOf(item));
  showLightboxItem(item);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}
function closeLightbox() {
  lightbox?.classList.remove('open');
  lightbox?.setAttribute('aria-hidden', 'true');
}
function moveLightbox(direction) {
  const items = visibleItems();
  if (!items.length) return;
  currentIndex = (currentIndex + direction + items.length) % items.length;
  showLightboxItem(items[currentIndex]);
}

galleryItems.forEach((item) => item.addEventListener('click', () => openLightbox(item)));
document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev')?.addEventListener('click', () => moveLightbox(-1));
document.querySelector('.lightbox-next')?.addEventListener('click', () => moveLightbox(1));
lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (event) => {
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') moveLightbox(-1);
  if (event.key === 'ArrowRight') moveLightbox(1);
});

const form = document.querySelector('#contact-form');
form?.addEventListener('submit', (event) => {
  event.preventEvent?.();
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('nome')?.toString().trim();
  const phone = data.get('telefone')?.toString().trim();
  const subject = data.get('assunto')?.toString().trim();
  const message = data.get('mensagem')?.toString().trim();
  const text = `Olá! Meu nome é ${name}.\nTelefone/WhatsApp: ${phone}\nAssunto: ${subject}\nMensagem: ${message}`;
  window.open(`https://wa.me/5511947526594?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
});
