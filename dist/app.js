import { products, studio, formatPrice, getProductSizes } from './catalog.js?v=20261212-print1';
import { prepareOrder, normalizePhone, normalizeTelegram } from './order.js?v=20261212-print1';
import { initPrintGuide } from './print-guide.js?v=20261212-print2';
import { startTypography } from './typography.js';
import { bindPhoneInput } from './phone-input.js';
import { initProjectForm } from './project-form.js?v=20261212-print1';

const $ = (selector) => document.querySelector(selector);
const dialog = $('#product-dialog');
const lightbox = $('#image-dialog');
const galleryMain = $('#gallery-main');
const galleryImage = $('#product-image');
const galleryThumbs = $('#gallery-thumbs');
const galleryButtons = galleryMain.querySelectorAll('[data-gallery-step]');
const sizeOptions = $('#size-options');
const photoAlt = (product, label) => `${product.type} «${product.name}». ${label}`;
let selectedProduct;
let galleryIndex = 0;
let selectedSize = '';
let selectedQuantity = 1;
let lastTrigger;

$('#catalog-count').textContent = products.length;
$('#product-grid').innerHTML = products.map((product) => {
  const cover = product.photos[0];
  const sizes = getProductSizes(product);
  return `
  <article class="product-card">
    <button type="button" class="product-card-image" data-product="${product.id}" aria-label="Посмотреть ${product.name}">
      <img src="${cover.src}" alt="${photoAlt(product, cover.label)}" width="${cover.width}" height="${cover.height}" loading="lazy">
      <span class="product-view-label">Смотреть фото</span>
    </button>
    <div class="product-card-text">
      <div class="product-title-row"><h3><button type="button" data-product="${product.id}">${product.name}</button></h3><span class="product-card-price">${formatPrice(product.price)}</span></div>
      <div class="color-row"><span class="color-dot" style="background:${product.colorHex}" aria-hidden="true"></span>${product.type} · ${product.color.toLowerCase()}</div>
      <div class="product-card-bottom"><span class="product-sizes">${sizes.length ? sizes.join(' · ') : 'Размер по запросу'}</span><button class="product-order-link" type="button" data-product="${product.id}">Выбрать <span aria-hidden="true">↗</span></button></div>
    </div>
  </article>`;
}).join('');

$('#quantity').max = String(studio.maxQuantity);

function validQuantity(quantity) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= studio.maxQuantity;
}
function updateQuantity() {
  selectedQuantity = Number($('#quantity').value);
  const valid = validQuantity(selectedQuantity);
  if (selectedProduct.price !== null) {
    $('#product-total').textContent = valid ? formatPrice(selectedProduct.price * selectedQuantity) : '...';
  }
  $('#quantity-decrease').disabled = valid && selectedQuantity === 1;
  $('#quantity-increase').disabled = valid && selectedQuantity === studio.maxQuantity;
  $('#quantity-error').textContent = '';
  $('#quantity').removeAttribute('aria-invalid');
}
function setQuantity(quantity) {
  $('#quantity').value = String(Math.max(1, Math.min(studio.maxQuantity, quantity)));
  updateQuantity();
}
$('#quantity').addEventListener('input', updateQuantity);
$('#quantity-decrease').addEventListener('click', () => setQuantity((Number.isInteger(selectedQuantity) ? selectedQuantity : 1) - 1));
$('#quantity-increase').addEventListener('click', () => setQuantity((Number.isInteger(selectedQuantity) ? selectedQuantity : 0) + 1));

function setStep(step) {
  $('#product-choice').hidden = step !== 'product';
  $('#order-step').hidden = step !== 'order';
  $('#ready-step').hidden = step !== 'ready';
  dialog.classList.toggle('in-order', step !== 'product');
  dialog.scrollTop = 0;
  // Keep a visible accessible dialog name on every step.
  dialog.setAttribute('aria-labelledby', step === 'product' ? 'product-title' : step === 'order' ? 'order-heading' : 'ready-heading');
}
$('#order-step .order-title').id = 'order-heading';
$('#ready-step h2').id = 'ready-heading';

function setGallery(index) {
  galleryIndex = index;
  const photo = { ...selectedProduct.photos[0], ...selectedProduct.photos[index] };
  galleryMain.classList.toggle('detail', Boolean(photo.zoom));
  galleryMain.style.setProperty('--detail-position', photo.position || 'center');
  galleryMain.style.setProperty('--detail-scale', photo.zoom || 1);
  galleryImage.src = photo.src;
  galleryImage.width = photo.width;
  galleryImage.height = photo.height;
  galleryImage.alt = photoAlt(selectedProduct, photo.label);
  $('#gallery-label').textContent = photo.label;
  galleryThumbs.querySelectorAll('[data-view]').forEach((button) => {
    const active = Number(button.dataset.view) === index;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function moveGallery(step) {
  const count = selectedProduct.photos.length;
  setGallery((galleryIndex + step + count) % count);
}

function openProduct(id, trigger) {
  selectedProduct = products.find((product) => product.id === id);
  if (!selectedProduct) return;
  lastTrigger = trigger;
  selectedSize = '';
  $('#product-title').textContent = selectedProduct.name;
  $('#product-tag').textContent = selectedProduct.tag.toUpperCase();
  $('#product-color').replaceChildren();
  const dot = document.createElement('span');
  dot.className = 'color-dot';
  dot.style.background = selectedProduct.colorHex;
  dot.setAttribute('aria-hidden', 'true');
  $('#product-color').append(dot, selectedProduct.color);
  const quoteOnly = selectedProduct.price === null;
  $('#product-price').textContent = quoteOnly ? formatPrice(null) : `${formatPrice(selectedProduct.price)} / шт.`;
  $('#purchase-total').hidden = quoteOnly;
  $('#start-order-label').textContent = quoteOnly ? 'Запросить цену' : 'Заказать футболку';
  setQuantity(1);
  $('#product-description').textContent = selectedProduct.description;
  const cover = selectedProduct.photos[0];
  galleryButtons.forEach((button) => { button.hidden = selectedProduct.photos.length < 2; });
  galleryThumbs.style.setProperty('--photo-count', selectedProduct.photos.length);
  galleryThumbs.innerHTML = selectedProduct.photos.map((photo, index) => `
    <button class="gallery-thumb" type="button" data-view="${index}" aria-pressed="false">
      <span class="gallery-thumb-preview"><img src="${photo.src || cover.src}" alt="" style="--detail-scale:${photo.zoom || 1};--detail-position:${photo.position || 'center'}"></span>
      <span>${photo.label}</span>
    </button>`).join('');
  const sizes = getProductSizes(selectedProduct);
  $('#product-size-choice').hidden = sizes.length === 0;
  $('#product-size-inquiry').hidden = sizes.length > 0;
  sizeOptions.innerHTML = sizes.map((size) => `<button class="size-button" type="button" data-size="${size}" aria-pressed="false">${size}</button>`).join('');
  $('#size-error').textContent = '';
  $('#size-help').hidden = true;
  $('#size-help-toggle').setAttribute('aria-expanded', 'false');
  clearFormError();
  // Customer contacts stay in this in-memory form only while the dialog is open.
  $('#order-form').reset();
  $('#order-message').value = '';
  $('#send-telegram').href = `https://t.me/${studio.telegram}`;
  $('.message-fallback').open = false;
  setGallery(0);
  setStep('product');
  document.body.classList.add('modal-open');
  dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-product]');
  if (trigger) openProduct(trigger.dataset.product, trigger);
});

sizeOptions.addEventListener('click', (event) => {
  const button = event.target.closest('[data-size]');
  if (!button) return;
  selectedSize = button.dataset.size;
  sizeOptions.querySelectorAll('[data-size]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  $('#size-error').textContent = '';
});

galleryThumbs.addEventListener('click', (event) => {
  const button = event.target.closest('[data-view]');
  if (button) setGallery(Number(button.dataset.view));
});
galleryButtons.forEach((button) => {
  button.addEventListener('click', () => moveGallery(Number(button.dataset.galleryStep)));
});
galleryMain.parentElement.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  moveGallery(event.key === 'ArrowLeft' ? -1 : 1);
});
$('#size-help-toggle').addEventListener('click', () => {
  const open = $('#size-help').hidden;
  $('#size-help').hidden = !open;
  $('#size-help-toggle').setAttribute('aria-expanded', String(open));
});
$('#gallery-expand').addEventListener('click', () => {
  $('#lightbox-image').src = galleryImage.src;
  $('#lightbox-image').alt = galleryImage.alt;
  lightbox.setAttribute('aria-label', galleryImage.alt);
  lightbox.querySelector('p').textContent = galleryImage.alt;
  lightbox.showModal();
});

for (const current of [dialog, lightbox]) {
  current.querySelector('[data-close]').addEventListener('click', () => current.close());
  current.addEventListener('click', (event) => {
    if (event.target !== current) return;
    const rect = current.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) current.close();
  });
}
dialog.addEventListener('close', () => {
  if (lightbox.open) lightbox.close();
  document.body.classList.remove('modal-open');
  $('#order-form').reset();
  $('#order-message').value = '';
  $('#send-telegram').href = `https://t.me/${studio.telegram}`;
  lastTrigger?.focus({ preventScroll: true });
});

$('#start-order').addEventListener('click', () => {
  if (getProductSizes(selectedProduct).length && !selectedSize) {
    $('#size-error').textContent = 'Выберите размер, чтобы продолжить.';
    $('.size-button').focus({ preventScroll: true });
    return;
  }
  if (!validQuantity(selectedQuantity)) {
    $('#quantity-error').textContent = `Укажите количество от 1 до ${studio.maxQuantity}.`;
    $('#quantity').setAttribute('aria-invalid', 'true');
    $('#quantity').focus({ preventScroll: true });
    return;
  }
  const strong = document.createElement('strong');
  strong.textContent = selectedProduct.name;
  const details = document.createElement('span');
  details.textContent = `${selectedProduct.color} · ${selectedSize || 'Размер уточним'} · ${selectedQuantity} шт.`;
  const total = document.createElement('span');
  total.textContent = selectedProduct.price === null
    ? formatPrice(null)
    : `${formatPrice(selectedProduct.price)} × ${selectedQuantity} = ${formatPrice(selectedProduct.price * selectedQuantity)}`;
  $('#order-summary').replaceChildren(strong, details, total);
  setStep('order');
  $('#phone').focus({ preventScroll: true });
});
$('#back-to-product').addEventListener('click', () => {
  setStep('product');
  $('#start-order').focus({ preventScroll: true });
});
$('#edit-order').addEventListener('click', () => {
  setStep('order');
  $('#phone').focus({ preventScroll: true });
});

function clearFormError() {
  $('#form-error').textContent = '';
  $('#phone').removeAttribute('aria-invalid');
  $('#telegram').removeAttribute('aria-invalid');
}
bindPhoneInput($('#phone'), clearFormError);
$('#telegram').addEventListener('input', clearFormError);
$('#order-form').addEventListener('submit', (event) => {
  event.preventDefault();
  clearFormError();
  try {
    const order = prepareOrder({
      productId: selectedProduct.id, size: selectedSize, quantity: selectedQuantity,
      phone: $('#phone').value, telegram: $('#telegram').value, comment: $('#comment').value,
    });
    $('#order-message').value = order.text;
    $('#send-telegram').href = order.url;
    $('#copy-status').textContent = '';
    setStep('ready');
    $('#send-telegram').focus({ preventScroll: true });
  } catch (error) {
    $('#form-error').textContent = error.message;
    const invalid = !normalizePhone($('#phone').value) ? $('#phone') : !normalizeTelegram($('#telegram').value) ? $('#telegram') : null;
    invalid?.setAttribute('aria-invalid', 'true');
    invalid?.focus({ preventScroll: true });
  }
});
$('#copy-order').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('#order-message').value);
    $('#copy-status').textContent = 'Готово! Вставьте сообщение в чат @ig_alferov.';
  } catch {
    $('#order-message').focus();
    $('#order-message').select();
    $('#copy-status').textContent = 'Текст выделен. Скопируйте его через меню или Ctrl+C.';
  }
});

$('.menu-button').addEventListener('click', () => {
  const open = $('.menu-button').getAttribute('aria-expanded') !== 'true';
  $('.menu-button').setAttribute('aria-expanded', String(open));
  $('.menu-button').setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  $('#mobile-nav').hidden = !open;
});
$('#mobile-nav').addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    $('#mobile-nav').hidden = true;
    $('.menu-button').setAttribute('aria-expanded', 'false');
    $('.menu-button').setAttribute('aria-label', 'Открыть меню');
  }
});
$('#year').textContent = new Date().getFullYear();
const printGuide = initPrintGuide();
initProjectForm({ getPrintSelection: () => printGuide.getSelection() });
startTypography();
