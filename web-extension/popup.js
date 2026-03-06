// popup.js

function renderQuote(quote) {
  document.getElementById('popup-quote').textContent = `"${quote.text}"`;
  document.getElementById('popup-author').textContent = `— ${quote.author}`;
}

function renderFavorite() {
  chrome.storage.local.get('favorite', ({ favorite }) => {
    if (favorite) {
      document.getElementById('fav-quote').textContent  = `"${favorite.text}"`;
      document.getElementById('fav-author').textContent = `— ${favorite.author}`;
      document.getElementById('fav-author').style.display = 'block';
    } else {
      document.getElementById('fav-quote').textContent    = 'No favorite saved yet.';
      document.getElementById('fav-author').style.display = 'none';
    }
  });
}

// Show a random quote on popup open
renderQuote(getRandomQuote());
renderFavorite();

// New quote button
document.getElementById('new-btn').addEventListener('click', () => {
  renderQuote(getRandomQuote());
});