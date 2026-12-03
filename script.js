'use strict';

/* ------------------------------------------------------------------
   ЕДИНОЕ МЕСТО ДЛЯ ССЫЛОК НА ЧАТ-БОТЫ
   Когда боты будут готовы, вставьте реальные URL между кавычками.
   Пример: vk: 'https://vk.me/flowyoga_ekb'
   Пока ссылка пустая, кнопка безопасно сообщает, что бот ещё не запущен.
------------------------------------------------------------------ */
const BOT_LINKS = {
  vk: 'https://vk.me/club243697983',
  telegram: 'https://t.me/flow_yoga_polina_bot'
};

document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('bookingDialog');
  const status = document.getElementById('bookingStatus');
  const toast = document.getElementById('toast');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('mainNav');

  const BOT_NAMES = { vk: 'ВКонтакте', telegram: 'Telegram' };
  const PENDING_TEXT = {
    vk: 'Ссылка на чат-бот ВКонтакте будет добавлена.',
    telegram: 'Ссылка на чат-бот Telegram будет добавлена.'
  };

  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4200);
  }

  function openBookingDialog() {
    status.textContent = '';
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeBookingDialog() {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }

  // Обновляем подписи в окне выбора в зависимости от наличия ссылок.
  Object.keys(BOT_LINKS).forEach((key) => {
    const note = document.querySelector(`[data-bot-note="${key}"]`);
    if (!note) return;
    note.textContent = BOT_LINKS[key]
      ? `Откроется чат-бот ${BOT_NAMES[key]}`
      : key === 'vk'
        ? 'Бот проходит тестирование — ссылка будет добавлена'
        : 'Бот в разработке — ссылка будет добавлена';
  });

  // Все основные CTA открывают выбор мессенджера.
  document.querySelectorAll('.js-open-booking').forEach((button) => {
    button.addEventListener('click', openBookingDialog);
  });

  document.querySelectorAll('[data-close-booking]').forEach((button) => {
    button.addEventListener('click', closeBookingDialog);
  });

  // Клик по затемнению закрывает окно.
  dialog.addEventListener('click', (event) => {
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) closeBookingDialog();
  });

  // Кнопки внутри окна выбора.
  document.querySelectorAll('[data-bot]').forEach((button) => {
    button.addEventListener('click', () => {
      const key = button.dataset.bot;
      const url = BOT_LINKS[key];

      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
        closeBookingDialog();
      } else {
        status.textContent = PENDING_TEXT[key] || 'Ссылка на чат-бот будет добавлена.';
      }
    });
  });

  // Прямые кнопки в контактах и подвале.
  document.querySelectorAll('[data-bot-direct]').forEach((link) => {
    const key = link.dataset.botDirect;
    const url = BOT_LINKS[key];

    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else {
      link.setAttribute('aria-disabled', 'true');
    }

    link.addEventListener('click', (event) => {
      if (url) return;
      event.preventDefault();
      showToast(`Ссылка на чат-бот ${BOT_NAMES[key] || ''} будет добавлена. Выберите другой канал записи.`);
    });
  });

  // Мобильное меню.
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) setMenu(false);
  });
});
