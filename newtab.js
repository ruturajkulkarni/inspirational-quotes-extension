// ── Background via Wikipedia API ──────────────────────────────────────────
// Query Wikipedia for main images of Barça/Messi/Camp Nou articles.
// Using fetch → blob → object URL bypasses Chrome extension CSP restrictions.

const WIKI_TOPICS = [
  { page: 'Camp_Nou',               credit: 'Camp Nou' },
  { page: 'Lionel_Messi',           credit: 'Lionel Messi' },
  { page: 'FC_Barcelona',           credit: 'FC Barcelona' },
  { page: 'Lionel_Messi_career_statistics', credit: 'Lionel Messi' },
  { page: 'Johan_Cruyff',           credit: 'Johan Cruyff' },
  { page: 'Andrés_Iniesta',         credit: 'Andrés Iniesta' },
  { page: 'Xavi',                   credit: 'Xavi Hernández' },
  { page: '2022_FIFA_World_Cup_Final', credit: 'Messi · 2022 World Cup Final' },
  { page: 'UEFA_Champions_League',  credit: 'UEFA Champions League' },
  { page: 'Ronaldinho',             credit: 'Ronaldinho' },
];

const FALLBACK_GRADIENTS = [
  'linear-gradient(135deg, #020818 0%, #003875 45%, #6b001f 100%)',
  'linear-gradient(160deg, #010b1f 0%, #004D98 60%, #12000a 100%)',
  'linear-gradient(135deg, #0a0005 0%, #A50044 50%, #020818 100%)',
  'linear-gradient(150deg, #050510 0%, #002a6e 40%, #5a0020 100%)',
];

let lastTopicIdx = -1;

function pickTopic() {
  const stored = parseInt(sessionStorage.getItem('lastTopicIdx') ?? '-1');
  let idx;
  do {
    idx = Math.floor(Math.random() * WIKI_TOPICS.length);
  } while (idx === stored && WIKI_TOPICS.length > 1);
  sessionStorage.setItem('lastTopicIdx', idx);
  lastTopicIdx = idx;
  return WIKI_TOPICS[idx];
}

function applyFallback() {
  const el = document.getElementById('bg');
  const g = FALLBACK_GRADIENTS[Math.floor(Math.random() * FALLBACK_GRADIENTS.length)];
  el.style.backgroundImage = g;
  el.style.opacity = '1';
}

async function applyBackground() {
  const el = document.getElementById('bg');
  const credit = document.getElementById('photoCredit');
  el.style.opacity = '0';

  const topic = pickTopic();

  try {
    // Step 1: ask Wikipedia API for the article's main image URL
    const apiUrl =
      `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(topic.page)}` +
      `&prop=pageimages&format=json&pithumbsize=1920&origin=*`;

    const res  = await fetch(apiUrl);
    const data = await res.json();
    const pages = data?.query?.pages ?? {};
    const page  = Object.values(pages)[0];
    const imgUrl = page?.thumbnail?.source;

    if (!imgUrl) throw new Error('no image');

    // Step 2: fetch image as blob → object URL (bypasses extension CSP)
    const imgRes  = await fetch(imgUrl);
    const blob    = await imgRes.blob();
    const blobUrl = URL.createObjectURL(blob);

    el.style.backgroundImage = `url('${blobUrl}')`;
    el.style.opacity = '1';
    credit.textContent = `${topic.credit} · Wikipedia`;

  } catch {
    applyFallback();
    credit.textContent = '';
  }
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
    applyBackground();
    wrap.classList.add('in');
    wrap.addEventListener('animationend', () => wrap.classList.remove('in'), { once: true });
  }, { once: true });
});
