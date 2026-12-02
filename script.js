const logo = document.querySelector(".logo");
const carousel = document.querySelectorAll(".bands_carousel");
const artist = document.querySelectorAll(".artist_display");
const playlist = document.querySelectorAll(".play_toggle_playlist");
const albums = document.querySelectorAll(".album_display");
const audio = document.querySelector("#audio");
const player = document.querySelector(".player");
const playerPlay = document.querySelector("#play .play_toggle");
const backButton = document.querySelector("#go_back");
const forwardButton = document.querySelector("#go_foward");
const playerCover = document.querySelector("#music_cover");
const playerTitle = document.querySelector("#music_title");
const playerArtist = document.querySelector("#music_artist");
const volumeToggle = document.querySelector(".volume_toggle");

logo.addEventListener("click", () => {
  logo.classList.toggle("logoMoved");
});

// ---------- Botões

carousel.forEach((carrossel) => {
  const leftButtoncarrossel = document.querySelector("#left_button");

  leftButtoncarrossel.addEventListener("click", () => {
    carrossel.scrollBy({ left: -400, behavior: "smooth" });
  });
});

carousel.forEach((carrossel) => {
  const rightButtoncarrossel = document.querySelector("#right_button");

  rightButtoncarrossel.addEventListener("click", () => {
    carrossel.scrollBy({ left: 400, behavior: "smooth" });
  });
});

// ----------- Alertas

artist.forEach((card) => {
  card.addEventListener("click", () => {
    alert(
      "HTTP ERROR 403: Acesso à página do artista negado. Não foi possível carregar as informações. Tente novamente mais tarde.",
    );
  });
});

playlist.forEach((card) => {
  card.addEventListener("click", () => {
    alert(
      "HTTP ERROR 403: Acesso à página da playlist negado. Não foi possível carregar as informações. Tente novamente mais tarde.",
    );
  });
});

// ----------- Player

let current = -1; // (-1 = nenhum tocando ainda)

// deixa só o play do álbum atual como "pause" e todos os outros como play
function updateButtons() {
  const isPlaying = !audio.paused;

  albums.forEach((card, i) => {
    card.querySelector(".play_toggle").checked = isPlaying && i === current;
  });
  playerPlay.checked = isPlaying;
}

// troca a música pela do álbum na posição "i" e mostra o player
function playAlbum(i) {
  current = i;
  const card = albums[i];

  audio.src = card.dataset.music; // vem do data-music do HTML
  audio.play();

  playerTitle.textContent = card.dataset.title; // vem do data-title do HTML
  playerArtist.textContent = card.querySelector(".card_sub").textContent;

  const cover = card.querySelector(".album_cover img").getAttribute("src");
  playerCover.style.backgroundImage = `url("${cover}")`;

  player.classList.add("player_visible");
}

albums.forEach((card, i) => {
  // botão de play do card
  card.querySelector(".play_toggle").addEventListener("change", (e) => {
    if (e.target.checked) {
      if (i === current) {
        audio.play(); // mesmo álbum: só continua de onde parou
      } else {
        playAlbum(i);
      }
    } else {
      audio.pause();
    }
  });

  // clique em qualquer outro lugar do card também começa a tocar
  card.addEventListener("click", (e) => {
    if (e.target.closest(".play_album")) return; // o botão de play já tratou
    if (i !== current) playAlbum(i);
  });
});

// play / pause do player
playerPlay.addEventListener("change", () => {
  if (playerPlay.checked) {
    audio.play();
  } else {
    audio.pause();
  }
});

// avançar e voltar seguem a ordem dos cards (dando a volta no fim/início)
forwardButton.addEventListener("click", () => {
  playAlbum((current + 1) % albums.length);
});

backButton.addEventListener("click", () => {
  playAlbum((current - 1 + albums.length) % albums.length);
});

// sempre que o áudio começa ou para, os botões se ajustam sozinhos
audio.addEventListener("play", updateButtons);
audio.addEventListener("pause", updateButtons);

// quando a música acaba, vai para a próxima
audio.addEventListener("ended", () => {
  playAlbum((current + 1) % albums.length);
});

// volume: marcado = mudo
volumeToggle.addEventListener("change", () => {
  audio.muted = volumeToggle.checked;
});
