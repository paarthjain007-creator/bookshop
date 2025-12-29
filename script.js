/* =========================
   Book Modal Logic
========================= */

document.addEventListener('DOMContentLoaded', () => {
  const bookModal = document.getElementById('bookModal');

  if (bookModal) {
    bookModal.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget || null;
      if (!trigger) return;

      // Prefer dataset when available
      const title = trigger.dataset.title || trigger.getAttribute('data-title') || 'Untitled';
      const author = trigger.dataset.author || trigger.getAttribute('data-author') || 'Unknown';
      const year = trigger.dataset.year || trigger.getAttribute('data-year') || '—';
      const img = trigger.dataset.img || trigger.getAttribute('data-img') || '';
      const desc = trigger.dataset.desc || trigger.getAttribute('data-desc') || '';

      const titleEl = bookModal.querySelector('.modal-title');
      const imgEl = bookModal.querySelector('.img-fluid');
      const authorEl = bookModal.querySelector('.book-author');
      const yearEl = bookModal.querySelector('.book-year');
      const descEl = bookModal.querySelector('.book-desc');

      if (titleEl) titleEl.textContent = title;
      if (authorEl) authorEl.textContent = author;
      if (yearEl) yearEl.textContent = year;
      if (descEl) descEl.textContent = desc;

      if (imgEl) {
        if (img) {
          imgEl.src = img;
          imgEl.alt = title + ' cover';
          imgEl.style.display = '';
        } else {
          imgEl.removeAttribute('src');
          imgEl.alt = '';
          imgEl.style.display = 'none';
        }
      }
    });
  }

  /* =========================
     Live Search
  ========================= */

  const searchInput = document.getElementById('searchBooks');
  const yearSelect = document.getElementById('filterYear');

  function getBookYear(book) {
    const meta = book.querySelector('.text-muted')?.innerText || '';
    const m = meta.match(/(19|20)\d{2}/);
    return m ? m[0] : '';
  }

  function filterBooks() {
    const q = (searchInput?.value || '').toLowerCase();
    const y = (yearSelect?.value || 'all');
    const books = document.querySelectorAll('.book-item');

    books.forEach(book => {
      const text = book.innerText.toLowerCase();
      const year = getBookYear(book);
      const matchesQuery = !q || text.includes(q);
      const matchesYear = y === 'all' || year === y;
      book.style.display = (matchesQuery && matchesYear) ? 'flex' : 'none';
    });
  }

  if (searchInput) searchInput.addEventListener('input', filterBooks);
  if (yearSelect) yearSelect.addEventListener('change', filterBooks);

  /* =========================
     Active Navbar Highlight
  ========================= */

  // Normalize current page filename (default to index.html when empty)
  let currentPage = location.pathname.split('/').pop();
  if (!currentPage) currentPage = 'index.html';

  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    // ignore anchors and external links
    if (href.startsWith('#') || href.startsWith('http')) return;
    const linkPage = href.split('/').pop() || 'index.html';
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  /* =========================
     Smooth Scroll (Optional)
  ========================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector(anchor.getAttribute('href'))?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* =========================
     Wishlist (localStorage)
  ========================= */

  const WLIST_KEY = 'luminara_wishlist_v1';

  function loadWishlist() {
    try { return JSON.parse(localStorage.getItem(WLIST_KEY) || '[]'); } catch (e) { return []; }
  }

  function saveWishlist(list) {
    try { localStorage.setItem(WLIST_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }

  function syncWishlistButtons() {
    const list = loadWishlist();
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
      const title = btn.dataset.title || '';
      if (list.includes(title)) {
        btn.classList.add('active');
        btn.textContent = 'Saved';
      } else {
        btn.classList.remove('active');
        btn.textContent = 'Add to Wishlist';
      }
    });
  }

  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest && e.target.closest('.wishlist-btn');
    if (!btn) return;
    const title = btn.dataset.title || '';
    if (!title) return;
    const list = loadWishlist();
    const idx = list.indexOf(title);
    if (idx === -1) list.push(title);
    else list.splice(idx, 1);
    saveWishlist(list);
    syncWishlistButtons();
  });

  syncWishlistButtons();
});
