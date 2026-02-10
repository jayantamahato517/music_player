// const songs = [
//   { name: "Ghawrbaari", file: "music_six.mp3" },
//   { name: "Song Two", file: "music/song2.mp3" },
//   { name: "Song Three", file: "music/song3.mp3" }
// ];

// let currentSong = 0;
// const audio = document.getElementById("audio");
// const title = document.getElementById("title");
// const progress = document.getElementById("progress");

// function loadSong(index) {
//   title.innerText = songs[index].name;
//   audio.src = songs[index].file;
// }

// loadSong(currentSong);

// function playPause() {
//   if (audio.paused) {
//     audio.play();
//   } else {
//     audio.pause();
//   }
// }

// function nextSong() {
//   currentSong = (currentSong + 1) % songs.length;
//   loadSong(currentSong);
//   audio.play();
// }

// function prevSong() {
//   currentSong = (currentSong - 1 + songs.length) % songs.length;
//   loadSong(currentSong);
//   audio.play();
// }

// audio.addEventListener("timeupdate", () => {
//   progress.value = (audio.currentTime / audio.duration) * 100;
// });

// progress.addEventListener("input", () => {
//   audio.currentTime = (progress.value * audio.duration) / 100;
// });










const songs = [
  { name: "Ghawrbaari", file: "music_six.mp3" },
  { name: "Tumse Behtar", file: "music_one.mp3" },
  { name: "Sitaare", file: "music_two.mp3" },
  { name: "Agar Tum Saath Ho", file: "music_three.mp3"},
  { name: "Nadaan Parinde", file: "music_seven.mp3"}
];

let currentSong = 0;
let isPlaying = false;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const progress = document.getElementById("progress");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

function loadSong(index) {
  title.innerText = songs[index].name;
  audio.src = songs[index].file;
}

loadSong(currentSong);

/* ▶ PLAY / ⏸ PAUSE */
playBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audio.play();
    playBtn.innerText = "⏸";
    isPlaying = true;
  } else {
    audio.pause();
    playBtn.innerText = "▶";
    isPlaying = false;
  }
});

/* ⏭ NEXT */
nextBtn.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  audio.play();
  playBtn.innerText = "⏸";
  isPlaying = true;
});

/* ⏮ PREVIOUS */
prevBtn.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  audio.play();
  playBtn.innerText = "⏸";
  isPlaying = true;
});

/* 🎯 PROGRESS BAR */
audio.addEventListener("timeupdate", () => {
  if (!isNaN(audio.duration)) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

/* ⏩ SEEK */
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

/* 🔁 AUTO NEXT SONG */
audio.addEventListener("ended", () => {
  nextBtn.click();
});

