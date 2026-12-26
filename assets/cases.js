(function () {
  var imgs = [].slice.call(document.querySelectorAll('img[data-lightbox]'));
  if (!imgs.length) return;
  var ru = document.documentElement.lang === 'ru';
  var box = document.createElement('div');
  box.className = 'lightbox lightbox-slides';
  box.innerHTML =
    '<button class="lightbox-close" aria-label="' + (ru ? 'Закрыть' : 'Close') + '">&times;</button>' +
    '<button class="lightbox-nav lightbox-prev" aria-label="' + (ru ? 'Назад' : 'Previous') + '">&lsaquo;</button>' +
    '<img alt="" />' +
    '<button class="lightbox-nav lightbox-next" aria-label="' + (ru ? 'Вперёд' : 'Next') + '">&rsaquo;</button>';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var cur = 0;
  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    big.src = imgs[cur].src;
    big.alt = imgs[cur].alt;
    box.classList.add('active');
    box.scrollLeft = 0;
  }
  function hide() { box.classList.remove('active'); }
  imgs.forEach(function (im, i) { im.addEventListener('click', function () { show(i); }); });
  box.querySelector('.lightbox-close').addEventListener('click', hide);
  box.querySelector('.lightbox-prev').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
  box.querySelector('.lightbox-next').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) hide(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('active')) return;
    if (e.key === 'Escape') hide();
    else if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
