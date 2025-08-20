const songs = [
    {
        title: "Shake It Off",
        artist: "Taylor Swift",
        src: "assets/songs/Shake.mp3",
        cover: "assets/cover/shake1.jpg"
    },
    {
        title: "Levitating",
        artist: "Dua Lipa",
        src: "assets/songs/Levitating.mp3",
        cover: "assets/cover/1.jpg"
    },
    {
        title: "Flowers",
        artist: "Miley Cyrus",
        src: "assets/songs/Flowers.mp3",
        cover: "assets/cover/flowers.jpg"
    },
    {
        title: "Stay",
        artist: "The Kid LAROI & Justin Bieber",
        src: "assets/songs/stay.mp3",
        cover: "assets/cover/stay.jpg"
    },
    
];

const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");
const coverEl = document.getElementById("cover");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const volumeSlider = document.getElementById("volume");
const autoplayCheckbox = document.getElementById("autoplay");
const playlistEl = document.getElementById("playlist");
const progressEl = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

let songIndex = 0;
let isPlaying = false;

const audio = new Audio();
audio.src = songs[songIndex].src;

function loadSong(index) {
    const song = songs[index];
    titleEl.textContent = song.title;
    artistEl.textContent = song.artist;
    coverEl.src = song.cover;
    audio.src = song.src;
    updatePlaylist();
}

function playSong() {
    isPlaying = true;
    playBtn.textContent = "⏸";
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playBtn.textContent = "▶";
    audio.pause();
}

playBtn.addEventListener("click", () => {
    isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songIndex);
    playSong();
}

function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songIndex);
    playSong();
}

audio.addEventListener("timeupdate", () => {
    const { currentTime, duration } = audio;
    progressEl.style.width = `${(currentTime / duration) * 100}%`;

    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
});

function formatTime(time) {
    const mins = Math.floor(time / 60) || 0;
    const secs = Math.floor(time % 60) || 0;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

volumeSlider.addEventListener("input", () => {
    audio.volume = volumeSlider.value;
});

autoplayCheckbox.addEventListener("change", () => {
    audio.onended = autoplayCheckbox.checked ? nextSong : null;
});

function updatePlaylist() {
    playlistEl.innerHTML = "";
    songs.forEach((song, i) => {
        const li = document.createElement("li");
        li.textContent = `${song.title} — ${song.artist}`;
        if (i === songIndex) li.style.background = "#10b981";
        li.addEventListener("click", () => {
            songIndex = i;
            loadSong(songIndex);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

loadSong(songIndex);
updatePlaylist();
