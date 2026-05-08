// ─── DATA ───────────────────────────────────────────────────────────────────

const charts = [
  { name: "Top 50 - Global", sub: "Your daily update of the most played tracks", emoji: "🌍", color: "#1db954" },
  { name: "Viral 50 - Global", sub: "Your daily update of the most viral tracks", emoji: "🔥", color: "#e91e63" },
  { name: "New Music Friday", sub: "The best new music, every Friday", emoji: "🎵", color: "#9c27b0" },
  { name: "Mega Hit Mix", sub: "The biggest hits all in one place", emoji: "⭐", color: "#ff9800" },
  { name: "Hot Hits India", sub: "The hottest tracks in India right now", emoji: "🇮🇳", color: "#ff5722" },
];

const recommended = [
  { name: "Blinding Lights", sub: "The Weeknd · Starboy", emoji: "💡", color: "#6a0dad" },
  { name: "Stay", sub: "Kid LAROI, Justin Bieber", emoji: "🌊", color: "#1565c0" },
  { name: "Levitating", sub: "Dua Lipa · Future Nostalgia", emoji: "🚀", color: "#7b1fa2" },
  { name: "Heat Waves", sub: "Glass Animals · Dreamland", emoji: "🌅", color: "#e65100" },
  { name: "As It Was", sub: "Harry Styles · Harry's House", emoji: "🏠", color: "#00695c" },
];

const artists = [
  { name: "The Weeknd", sub: "Artist", emoji: "🎤", color: "#37474f" },
  { name: "Dua Lipa", sub: "Artist", emoji: "🎤", color: "#880e4f" },
  { name: "Drake", sub: "Artist", emoji: "🎤", color: "#1a237e" },
  { name: "Taylor Swift", sub: "Artist", emoji: "🎤", color: "#b71c1c" },
  { name: "Ed Sheeran", sub: "Artist", emoji: "🎤", color: "#f57f17" },
];

// ─── RENDER CARDS ────────────────────────────────────────────────────────────

function renderCards(containerId, items, isCircle = false) {
  const container = document.getElementById(containerId);
  container.innerHTML = items.map(item => `
    <div class="card" onclick="playSong('${item.name}', '${item.sub}', '${item.color}')">
      <div class="card-img${isCircle ? ' circle' : ''}" style="background:${item.color}20; font-size: 52px;">
        ${item.emoji}
      </div>
      <p class="card-name">${item.name}</p>
      <p class="card-sub">${item.sub}</p>
      <button class="card-play" onclick="event.stopPropagation(); playSong('${item.name}', '${item.sub}', '${item.color}')">
        <i class="fas fa-play"></i>
      </button>
    </div>
  `).join('');
}

// ─── PLAYER STATE ────────────────────────────────────────────────────────────

let isPlaying = false;
let progress = 0;
let duration = 210; // seconds (fake)
let progressInterval = null;
let volume = 0.7;

function playSong(title, artist, color) {
  document.getElementById('playerTitle').textContent = title;
  document.getElementById('playerArtist').textContent = artist;
  document.getElementById('playerThumb').style.background = color + '33';
  document.getElementById('playerThumb').style.fontSize = '28px';
  document.getElementById('playerThumb').innerHTML = '🎵';

  progress = 0;
  duration = Math.floor(Math.random() * 120) + 150;
  isPlaying = true;
  updatePlayIcon();
  startProgress();
  document.getElementById('totalTime').textContent = formatTime(duration);
}

function togglePlay() {
  isPlaying = !isPlaying;
  updatePlayIcon();
  if (isPlaying) startProgress();
  else stopProgress();
}

function updatePlayIcon() {
  document.getElementById('playIcon').className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
}

function startProgress() {
  stopProgress();
  progressInterval = setInterval(() => {
    if (progress >= duration) { progress = 0; isPlaying = false; updatePlayIcon(); return; }
    progress++;
    updateProgressUI();
  }, 1000);
}

function stopProgress() {
  if (progressInterval) clearInterval(progressInterval);
}

function updateProgressUI() {
  const pct = (progress / duration) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressThumb').style.left = pct + '%';
  document.getElementById('currentTime').textContent = formatTime(progress);
}

function seek(e) {
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  progress = Math.floor(pct * duration);
  updateProgressUI();
}

function setVolume(e) {
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  volume = Math.max(0, Math.min(1, pct));
  document.getElementById('volumeFill').style.width = (volume * 100) + '%';
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, '0')}`;
}

// ─── SEARCH ──────────────────────────────────────────────────────────────────

document.querySelector('.search-box input').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  if (!q) { document.querySelector('.content h2').textContent = 'Good Evening'; return; }
  document.querySelector('.content h2').textContent = `Results for "${this.value}"`;
});

// ─── INIT ─────────────────────────────────────────────────────────────────────

renderCards('charts', charts);
renderCards('recommended', recommended);
renderCards('artists', artists, true);
