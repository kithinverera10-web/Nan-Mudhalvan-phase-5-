const demoAudio = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

const songs = [
  { id:'s1', title:'Rahein Na Rahein Hum', meta:'Sachin-Jigar, Soumyadeep Sarkar', img:'https://picsum.photos/seed/rai1/400/400', audio: demoAudio },
  { id:'s2', title:'Oorum Blood', meta:'Sai Abhyankkar, Paal Dabba', img:'https://picsum.photos/seed/oorum/400/400', audio: demoAudio },
  { id:'s3', title:'Tumse Behtar', meta:'Tanishk Bagchi, Arijit Singh', img:'https://picsum.photos/seed/tumse/400/400', audio: demoAudio },
  { id:'s4', title:'Kashish', meta:'Ashish Bhatia, Omkar', img:'https://picsum.photos/seed/kash/400/400', audio: demoAudio },
  { id:'s5', title:'Eyes Closed', meta:'JISOO, ZAYN', img:'https://picsum.photos/seed/eyes/400/400', audio: demoAudio },
  { id:'s6', title:'Mera Hua', meta:'Annnur R Pathakk', img:'https://picsum.photos/seed/mera/400/400', audio: demoAudio },
];

const artists = [
  { name:'A.R. Rahman', img:'https://picsum.photos/seed/ar/300/300' },
  { name:'Arijit Singh', img:'https://picsum.photos/seed/arijit/300/300' },
  { name:'Shreya Ghoshal', img:'https://picsum.photos/seed/shreya/300/300' },
  { name:'Badshah', img:'https://picsum.photos/seed/bad/300/300' },
  { name:'Nucleya', img:'https://picsum.photos/seed/nuc/300/300' },
];

const grid = document.getElementById('trendingGrid');
const artistsRow = document.getElementById('artistsRow');
const playerBar = document.getElementById('playerBar');
const playerTitle = document.getElementById('playerTitle');
const playerSub = document.getElementById('playerSub');
const playerArt = document.getElementById('playerArt');
const playerToggle = document.getElementById('playerToggle');
const searchInput = document.getElementById('searchInput');

const audio = new Audio();
audio.preload = "auto";
let currentSongId = null;

const likedKey = 'mm_liked_songs_v1';
let likedSet;
try {
  likedSet = new Set(JSON.parse(localStorage.getItem(likedKey) || '[]'));
} catch {
  likedSet = new Set();
}

function renderSongs(list) {
  grid.innerHTML = '';
  list.forEach(song => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="art" style="background-image:url('${song.img}')" data-id="${song.id}" aria-label="${song.title}"></div>
      <div>
        <div class="title">${song.title}</div>
        <div class="meta">${song.meta}</div>
      </div>
      <div class="actions">
        <div class="play-btn" data-id="${song.id}">▶ Play</div>
        <div class="heart ${likedSet.has(song.id) ? 'liked' : ''}" data-id="${song.id}">❤</div>
      </div>`;
    const playBtn = card.querySelector('.play-btn');
    const heart = card.querySelector('.heart');
    playBtn.addEventListener('click', () => playSong(song));
    heart.addEventListener('click', () => toggleLike(song.id, heart));
    grid.appendChild(card);
  });
}

function renderArtists() {
  artistsRow.innerHTML = '';
  artists.forEach(a => {
    const d = document.createElement('div');
    d.className = 'artist';
    d.innerHTML = `
      <div class="circle" style="background-image:url('${a.img}')"></div>
      <div class="name">${a.name}</div>`;
    artistsRow.appendChild(d);
  });
}

function toggleLike(id, el) {
  if (likedSet.has(id)) {
    likedSet.delete(id);
    el.classList.remove('liked');
  } else {
    likedSet.add(id);
    el.classList.add('liked');
  }
  localStorage.setItem(likedKey, JSON.stringify([...likedSet]));
}

function playSong(song) {
  if (currentSongId === song.id && !audio.paused) {
    audio.pause();
    playerToggle.textContent = 'Play';
    return;
  }

  audio.src = song.audio;
  audio.currentTime = 0;
  audio.play().catch(() => {
    console.warn('Autoplay blocked. Click to start playback.');
  });

  currentSongId = song.id;
  playerTitle.textContent = song.title;
  playerSub.textContent = song.meta;
  playerArt.style.backgroundImage = `url('${song.img}')`;
  playerBar.style.display = 'flex';
  playerToggle.textContent = 'Pause';
}

audio.addEventListener('play', () => playerToggle.textContent = 'Pause');
audio.addEventListener('pause', () => playerToggle.textContent = 'Play');
audio.addEventListener('ended', () => playerToggle.textContent = 'Play');

playerToggle.addEventListener('click', () => {
  if (!audio.src) return;
  if (audio.paused) audio.play();
  else audio.pause();
});

searchInput.addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  if (!q) renderSongs(songs);
  else renderSongs(songs.filter(s => s.title.toLowerCase().includes(q) || s.meta.toLowerCase().includes(q)));
});

document.getElementById('createPlaylist').addEventListener('click', () => alert('Create playlist — feature coming soon'));
document.getElementById('browsePod').addEventListener('click', () => alert('Browse podcasts — feature coming soon'));

renderSongs(songs);
renderArtists();

document.addEventListener('keydown', e => {
  if (e.key === ' ' && document.activeElement.classList.contains('play-btn')) {
    e.preventDefault();
    document.activeElement.click();
  }
});
