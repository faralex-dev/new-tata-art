// Появление элементов при прокрутке (вместо ScrollMagic).
(() => {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    // показано, если элемент на экране или уже выше него
    entry.target.classList.toggle('visible', entry.isIntersecting || entry.boundingClientRect.top < 0);
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => observer.observe(el));
})();

// Список UX: один открытый пункт; на компьютере текст справа, на телефоне под кнопкой.
(() => {
  const pills = [...document.querySelectorAll('.pill')];
  const open = (active) => pills.forEach((pill) => {
    const on = pill === active;
    pill.setAttribute('aria-expanded', on);
    document.getElementById(pill.getAttribute('aria-controls')).classList.toggle('open', on);
  });
  pills.forEach((pill) => pill.addEventListener('click', () => {
    const top = pill.getBoundingClientRect().top;
    open(pill);
    window.scrollBy(0, pill.getBoundingClientRect().top - top); // кнопка остаётся под пальцем
  }));
  open(pills[0]);
})();
