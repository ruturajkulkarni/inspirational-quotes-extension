// ── Background images ─────────────────────────────────────────────────────
// Curated Wikimedia Commons images: Camp Nou, FC Barcelona, football stadiums
// All freely licensed, stable CDN URLs
const BACKGROUNDS = [
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Camp_Nou_aerial_%28cropped%29.jpg/1280px-Camp_Nou_aerial_%28cropped%29.jpg',
    credit: 'Camp Nou · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Camp_Nou_-_FC_Barcelona_vs_Real_Madrid_CF%2C_2014-03-23_%281%29.jpg/1280px-Camp_Nou_-_FC_Barcelona_vs_Real_Madrid_CF%2C_2014-03-23_%281%29.jpg',
    credit: 'El Clásico, Camp Nou · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Fc_barcelona_stadium.jpg/1280px-Fc_barcelona_stadium.jpg',
    credit: 'Camp Nou · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Messi_vs_Nigeria_2018_%28cropped%29.jpg/854px-Messi_vs_Nigeria_2018_%28cropped%29.jpg',
    credit: 'Lionel Messi · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Messi_Argentine_2022_FIFA_World_Cup.jpg/1024px-Messi_Argentine_2022_FIFA_World_Cup.jpg',
    credit: 'Messi · 2022 FIFA World Cup · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Messi_Argentina_2022.jpg/1024px-Messi_Argentina_2022.jpg',
    credit: 'Lionel Messi · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/FC_Barcelona_vs_Atletico_de_Madrid%2C_2013-05-28_%282%29.jpg/1280px-FC_Barcelona_vs_Atletico_de_Madrid%2C_2013-05-28_%282%29.jpg',
    credit: 'FC Barcelona · Camp Nou · Wikimedia Commons'
  },
  {
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Nou_Camp_inside_down.jpg/1280px-Nou_Camp_inside_down.jpg',
    credit: 'Camp Nou interior · Wikimedia Commons'
  },
];

// Pick a different background every tab (never repeat back-to-back)
function getBackground() {
  const lastIdx = parseInt(sessionStorage.getItem('lastBgIndex') ?? '-1');
  let idx;
  do {
    idx = Math.floor(Math.random() * BACKGROUNDS.length);
  } while (idx === lastIdx && BACKGROUNDS.length > 1);
  sessionStorage.setItem('lastBgIndex', idx);
  return BACKGROUNDS[idx];
}

function applyBackground() {
  const bg = getBackground();
  const el = document.getElementById('bg');
  const credit = document.getElementById('photoCredit');

  // Fade out → swap image → fade in
  el.style.opacity = '0';
  const img = new Image();
  img.onload = () => {
    el.style.backgroundImage = `url('${bg.url}')`;
    el.style.opacity = '1';
    credit.textContent = bg.credit;
  };
  img.onerror = () => {
    // If image fails to load, use a Barça-colored gradient fallback
    el.style.backgroundImage =
      'linear-gradient(135deg, #020818 0%, #003875 40%, #6b001f 100%)';
    el.style.opacity = '1';
    credit.textContent = '';
  };
  img.src = bg.url;
}

applyBackground();

// ── Quote ─────────────────────────────────────────────────────────────────
const wrap      = document.getElementById('quoteWrap');
const quoteText = document.getElementById('quoteText');
const quoteAuth = document.getElementById('quoteAuthor');

function render(quote) {
  quoteText.textContent = quote.text;
  quoteAuth.textContent = quote.author;
}

render(getRandomQuote());

document.getElementById('nextBtn').addEventListener('click', () => {
  wrap.classList.remove('in');
  wrap.classList.add('out');

  wrap.addEventListener('animationend', () => {
    wrap.classList.remove('out');
    render(getRandomQuote());
    applyBackground();           // new image on each quote refresh too
    wrap.classList.add('in');
    wrap.addEventListener('animationend', () => wrap.classList.remove('in'), { once: true });
  }, { once: true });
});
