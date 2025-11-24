const songs = [
  {
    title: "Raja ko Rani se Pyaar",
    artist: "Udit & Alka",
    src: "Raja ko rani se Pyaar.mp3"
  },
  {
    title: "Ho Gaya hai Tujhko",
    artist: "Lata Mangeshkar & Udit",
    src: "Ho Gaya hai Tujhko.mp3"
  },
  {
    title: "Kuch Kuch Hota Hai",
    artist: "Alka & Udit",
    src: "Kuch Kuch Hota Hai.mp3"
  },
   {
    title: "Tujhe Dekha Toh",
    artist: "Alka & Udit",
    src: "Tujhe Dekha Toh.mp3"
  }
];

let index = 0;
const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playBtn = document.getElementById("play");

function loadSong(i) {
  audio.src = songs[i].src;
  title.innerText = songs[i].title;
  artist.innerText = songs[i].artist;
}

loadSong(index);

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.innerText = "⏸";
  } else {
    audio.pause();
    playBtn.innerText = "▶";
  }
});

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
});

document.getElementById("prev").addEventListener("click", () => {
  index = (index - 1 + songs.length) % songs.length;
  loadSong(index);
  audio.play();
  playBtn.innerText = "⏸";
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value * audio.duration) / 100;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

audio.addEventListener("ended", () => {
  index = (index + 1) % songs.length;
  loadSong(index);
  audio.play();
});

const playlistDiv = document.getElementById("playlist");
songs.forEach((song, i) => {
  let div = document.createElement("div");
  div.className = "song";
  div.innerText = song.title + " - " + song.artist;
  div.addEventListener("click", () => {
    index = i;
    loadSong(index);
    audio.play();
    playBtn.innerText = "⏸";
  });
  playlistDiv.appendChild(div);
});
