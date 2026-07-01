const playButton = document.getElementById("play");
const pauseButton = document.getElementById("pause");
const nextButton = document.getElementById("next");
const prevButton = document.getElementById("previous");
const playerSongTitle = document.getElementById("player-song-title");
const playerSongArtist = document.getElementById("player-song-artist");
const playerAlbumArt = document.querySelector("#player-album-art img");
const playlistSongs = document.getElementById("playlist-songs");

const allSongs = [
  {
    id: 0,
    title: "Scratching The Surface",
    artist: "Quincy Larson",
    duration: "4:25",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/scratching-the-surface.mp3",
  },
  {
    id: 1,
    title: "Can't Stay Down",
    artist: "Quincy Larson",
    duration: "4:15",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/can't-stay-down.mp3",
  },
  {
    id: 2,
    title: "Still Learning",
    artist: "Quincy Larson",
    duration: "3:51",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/still-learning.mp3",
  },
  {
    id: 3,
    title: "Cruising for a Musing",
    artist: "Quincy Larson",
    duration: "3:34",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/cruising-for-a-musing.mp3",
  },
  {
    id: 4,
    title: "Never Not Favored",
    artist: "Quincy Larson",
    duration: "3:35",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/never-not-favored.mp3",
  },
  {
    id: 5,
    title: "From the Ground Up",
    artist: "Quincy Larson",
    duration: "3:12",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/from-the-ground-up.mp3",
  },
  {
    id: 6,
    title: "Walking on Air",
    artist: "Quincy Larson",
    duration: "3:25",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/walking-on-air.mp3",
  },
  {
    id: 7,
    title: "Can't Stop Me. Can't Even Slow Me Down.",
    artist: "Quincy Larson",
    duration: "3:52",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/cant-stop-me-cant-even-slow-me-down.mp3",
  },
  {
    id: 8,
    title: "The Surest Way Out is Through",
    artist: "Quincy Larson",
    duration: "3:10",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/the-surest-way-out-is-through.mp3",
  },
  {
    id: 9,
    title: "Chasing That Feeling",
    artist: "Quincy Larson",
    duration: "2:43",
    src: "https://cdn.freecodecamp.org/curriculum/js-music-player/chasing-that-feeling.mp3",
  },
];

const audio = new Audio();

let userData = {
  songs: allSongs,
  currentSong: null,
  songCurrentTime: 0,
};

function updatePlayerDisplay(song) {
  playerSongTitle.textContent = song.title;
  playerSongArtist.textContent = song.artist;
  playerAlbumArt.src = "https://cdn.freecodecamp.org/curriculum/js-music-player/quincy-larson-album-art.jpg";
  playerAlbumArt.alt = `${song.title} cover art`;
}

function updatePlaylistSelection(songId) {
  const songElements = playlistSongs.querySelectorAll("li");

  songElements.forEach((songElement) => {
    const songIndex = Number(songElement.id.split("-")[1]);
    const isCurrentSong = songIndex === songId;
    songElement.setAttribute("aria-current", isCurrentSong ? "true" : "false");
  });
}

function setPlayerButtonsState(isPlaying) {
  playButton.classList.toggle("hidden", isPlaying);
  pauseButton.classList.toggle("hidden", !isPlaying);
}

function playSong(id) {
  const song = userData.songs.find((entry) => entry.id === id);

  if (!song) {
    return;
  }

  if (audio.src !== song.src) {
    audio.src = song.src;
    audio.currentTime = 0;
  }

  userData.currentSong = song;
  userData.songCurrentTime = 0;
  updatePlayerDisplay(song);
  updatePlaylistSelection(song.id);
  audio.play().catch(() => {});
}

function playCurrentSong() {
  if (!userData.currentSong) {
    playSong(0);
    return;
  }

  audio.play().catch(() => {});
}

function pauseSong() {
  audio.pause();
}

function playPreviousSong() {
  if (!userData.currentSong) {
    playSong(0);
    return;
  }

  const currentIndex = userData.songs.findIndex((song) => song.id === userData.currentSong.id);
  const previousIndex = currentIndex <= 0 ? userData.songs.length - 1 : currentIndex - 1;
  playSong(userData.songs[previousIndex].id);
}

function playNextSong() {
  if (!userData.currentSong) {
    playSong(0);
    return;
  }

  const currentIndex = userData.songs.findIndex((song) => song.id === userData.currentSong.id);
  const nextIndex = currentIndex >= userData.songs.length - 1 ? 0 : currentIndex + 1;
  playSong(userData.songs[nextIndex].id);
}

playButton.addEventListener("click", playCurrentSong);
pauseButton.addEventListener("click", pauseSong);
nextButton.addEventListener("click", playNextSong);
prevButton.addEventListener("click", playPreviousSong);

playlistSongs.addEventListener("click", (event) => {
  const songButton = event.target.closest("button");

  if (!songButton) {
    return;
  }

  const songElement = songButton.closest("li");

  if (!songElement) {
    return;
  }

  const songId = Number(songElement.id.split("-")[1]);
  playSong(songId);
});

audio.addEventListener("play", () => setPlayerButtonsState(true));
audio.addEventListener("pause", () => setPlayerButtonsState(false));
audio.addEventListener("ended", playNextSong);

setPlayerButtonsState(false);
updatePlayerDisplay(allSongs[0]);
updatePlaylistSelection(allSongs[0].id);