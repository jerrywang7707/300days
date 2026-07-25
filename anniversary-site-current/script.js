const coverScreen = document.querySelector("#coverScreen");
const homeScreen = document.querySelector("#homeScreen");
const dateScreen = document.querySelector("#dateScreen");
const letterScreen = document.querySelector("#letterScreen");
const blankScreen = document.querySelector("#blankScreen");
const openBtn = document.querySelector("#openBtn");
const dateBackBtn = document.querySelector("#dateBackBtn");
const letterBackBtn = document.querySelector("#letterBackBtn");
const backBtn = document.querySelector("#backBtn");
const homeBackBtn = document.querySelector("#homeBackBtn");
const rescueYesBtn = document.querySelector("#rescueYesBtn");
const runawayBtn = document.querySelector("#runawayBtn");
const rejectAlert = document.querySelector("#rejectAlert");
const coverActions = document.querySelector(".cover-actions");
const musicBtn = document.querySelector("#musicBtn");
const bgMusic = document.querySelector("#bgMusic");
const albumCoverImage = document.querySelector("#albumCoverImage");
const trackTitle = document.querySelector("#trackTitle");
const trackArtist = document.querySelector("#trackArtist");
const trackStatus = document.querySelector("#trackStatus");
const prevTrackBtn = document.querySelector("#prevTrackBtn");
const playTrackBtn = document.querySelector("#playTrackBtn");
const nextTrackBtn = document.querySelector("#nextTrackBtn");
const modal = document.querySelector("#modal");
const closeModal = document.querySelector("#closeModal");
const panels = document.querySelectorAll(".panel");
const featureCards = document.querySelectorAll(".feature-card");
const datePlanner = document.querySelector("#datePlanner");
const dateResult = document.querySelector("#dateResult");
const closeDateResult = document.querySelector("#closeDateResult");
const resultDate = document.querySelector("#resultDate");
const resultFood = document.querySelector("#resultFood");
const resultActivity = document.querySelector("#resultActivity");
const resultGift = document.querySelector("#resultGift");
const envelopeOpenBtn = document.querySelector("#envelopeOpenBtn");
const letterReveal = document.querySelector("#letterReveal");
const closeLetterReveal = document.querySelector("#closeLetterReveal");
const traitButtons = document.querySelectorAll(".trait, .mouse-pop");
const traitPopover = document.querySelector("#traitPopover");
const closeTraitPopover = document.querySelector("#closeTraitPopover");
const traitImage = document.querySelector("#traitImage");
const sphere = document.querySelector(".sphere");
const memoryStory = document.querySelector("#memoryStory");
const closeMemoryStory = document.querySelector("#closeMemoryStory");
const storyTitle = document.querySelector("#storyTitle");
const storyPhoto = document.querySelector("#storyPhoto");
const storyText = document.querySelector("#storyText");
let noAttempts = 0;
let letterRevealTimer;
let currentTrackIndex = 0;

const playlist = [
  {
    title: "Cruel Summer",
    artist: "Taylor Swift",
    src: "assets/cruel-summer.mp3",
    cover: "assets/cover-cruel-summer.png",
  },
  {
    title: "First Love",
    artist: "Sabrina",
    src: "assets/first-love.mp3",
    cover: "assets/cover-first-love.png",
  },
  {
    title: "Beauty And A Beat",
    artist: "Justin Bieber ft. Nicki Minaj",
    src: "assets/beauty-and-a-beast.mp3",
    cover: "assets/cover-beauty-and-a-beast.png",
  },
];

const traitPhotos = {
  handsome: {
    src: "assets/trait-handsome.jpeg",
    alt: "Handsome photo",
  },
  cute: {
    src: "assets/trait-cute.jpeg",
    alt: "Cute photo",
  },
  smart: {
    src: "assets/trait-smart.jpeg",
    alt: "Smart photo",
  },
  brilliant: {
    src: "assets/trait-brilliant.jpeg",
    alt: "Brilliant photo",
  },
  mouse: {
    src: "assets/trait-mouse.jpeg",
    alt: "Mouse photo",
  },
};

const memoryStories = [
  {
    title: "Memory 01",
    photo: "assets/memory-01.jpeg",
    text: "Our first picture together!!!",
  },
  {
    title: "Memory 02",
    photo: "assets/memory-02.jpeg",
    text: "First date kekekke, i was so nervous tho.",
  },
  {
    title: "Memory 03",
    photo: "assets/memory-03.jpeg",
    text: "One Month Yeaaaa, my first official post about u.",
  },
  {
    title: "Memory 04",
    photo: "assets/memory-04.jpeg",
    text: "U always look so cute when we calling",
  },
  {
    title: "Memory 05",
    photo: "assets/memory-05.jpeg",
    text: "I know u don't like this, but i found it so cute tho",
  },
  {
    title: "Memory 06",
    photo: "assets/memory-06.jpeg",
    text: "My cutie fatty eating >_<",
  },
  {
    title: "Memory 07",
    photo: "assets/memory-07.jpeg",
    text: "Two cuties of mine, I miss both of u TT",
  },
  {
    title: "Memory 08",
    photo: "assets/memory-08.jpeg",
    text: "lululululululuuuu",
  },
  {
    title: "Memory 09",
    photo: "assets/memory-09.jpeg",
    text: "Funny pic lmaooo",
  },
  {
    title: "Memory 10",
    photo: "assets/memory-10.jpeg",
    text: "First formal tgt. u look so pretty that day!",
  },
  {
    title: "Memory 11",
    photo: "assets/memory-11.jpeg",
    text: "Beach picnincccc, let's do it again!",
  },
  {
    title: "Memory 12",
    photo: "assets/memory-12.jpeg",
    text: "I took ur profile pic, I AM SO PROUD",
  },
  {
    title: "Memory 13",
    photo: "assets/memory-13.jpeg",
    text: "Cutest pic kekekek, my fav",
  },
  {
    title: "Memory 14",
    photo: "assets/memory-14.jpeg",
    text: "My favorite picture of us, I always show this to aunties when they ask me to show u",
  },
  {
    title: "Memory 15",
    photo: "assets/memory-15.jpeg",
    text: "Sillllyyyy",
  },
  {
    title: "Memory 16",
    photo: "assets/memory-16.jpeg",
    text: "Siuuuu~~~",
  },
  {
    title: "Memory 17",
    photo: "assets/memory-17.jpeg",
    text: "my background kekkekeke",
  },
  {
    title: "Memory 18",
    photo: "assets/memory-18.jpeg",
    text: "fav photobooth lmaooo",
  },
  {
    title: "Memory 19",
    photo: "assets/memory-19.jpeg",
    text: "why we always love judging ppl",
  },
  {
    title: "Memory 20",
    photo: "assets/memory-20.jpeg",
    text: "Story space for this picture.",
  },
];

const memoryRows = [-198, -66, 66, 198];
const memoryRowMotion = [
  { duration: "42s", start: "-34deg", direction: "normal" },
  { duration: "32s", start: "-20deg", direction: "reverse" },
  { duration: "37s", start: "-42deg", direction: "normal" },
  { duration: "29s", start: "-26deg", direction: "reverse" },
];
const memoryColumnCount = 12;

function buildMemoryWall() {
  const rows = memoryRows.map((rowY, rowIndex) => {
    const motion = memoryRowMotion[rowIndex];
    const tiles = [];

    for (let column = 0; column < memoryColumnCount; column += 1) {
      const tileNumber = column * memoryRows.length + rowIndex + 1;
      const memoryIndex = (tileNumber - 1) % memoryStories.length;
      const memory = memoryStories[memoryIndex];

      tiles.push(`
        <button
          class="item memory-tile"
          type="button"
          data-memory="${memoryIndex}"
          aria-label="Open ${memory.title}"
          style="--column: ${column}; --photo-src: url('${memory.photo}');"
        >
          <span class="item__image"></span>
        </button>
      `);
    }

    return `
      <div class="memory-row" style="--row-y: ${rowY}px; --spin-duration: ${motion.duration}; --spin-start: ${motion.start}; --spin-direction: ${motion.direction};">
        ${tiles.join("")}
      </div>
    `;
  });

  sphere.innerHTML = rows.join("");
}

function openInvitation() {
  coverScreen.classList.add("hidden");
  dateScreen.classList.add("hidden");
  letterScreen.classList.add("hidden");
  blankScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
  rejectAlert.classList.add("hidden");
}

function openDatePage() {
  homeScreen.classList.add("hidden");
  letterScreen.classList.add("hidden");
  blankScreen.classList.add("hidden");
  dateResult.classList.add("hidden");
  dateScreen.classList.remove("hidden");
}

function resetLetterPage() {
  window.clearTimeout(letterRevealTimer);
  envelopeOpenBtn.classList.remove("is-open");
  envelopeOpenBtn.setAttribute("aria-expanded", "false");
  letterReveal.classList.remove("is-visible");
}

function openLetterPage() {
  homeScreen.classList.add("hidden");
  dateScreen.classList.add("hidden");
  blankScreen.classList.add("hidden");
  letterScreen.classList.remove("hidden");
  resetLetterPage();
}

function openBlankPage() {
  homeScreen.classList.add("hidden");
  dateScreen.classList.add("hidden");
  letterScreen.classList.add("hidden");
  blankScreen.classList.remove("hidden");
}

function openPanel(panelId) {
  panels.forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== panelId);
  });
  modal.classList.remove("hidden");
}

function returnToCover() {
  homeScreen.classList.add("hidden");
  dateScreen.classList.add("hidden");
  letterScreen.classList.add("hidden");
  blankScreen.classList.add("hidden");
  rejectAlert.classList.add("hidden");
  coverScreen.classList.remove("no-locked");
  coverScreen.classList.remove("hidden");
  noAttempts = 0;
  runawayBtn.classList.remove("is-running");
  runawayBtn.removeAttribute("style");
}

function moveNoButton() {
  const actionWidth = coverActions.clientWidth;
  const actionHeight = coverActions.clientHeight;
  const buttonWidth = Math.min(actionWidth * 0.45, 140);
  const buttonHeight = 58;
  const maxX = Math.max(0, actionWidth - buttonWidth);
  const maxY = Math.max(0, actionHeight - buttonHeight - 8);
  const jumps = [
    { x: maxX, y: 0, r: 9 },
    { x: Math.round(maxX * 0.18), y: maxY, r: -10 },
    { x: Math.round(maxX * 0.72), y: Math.round(maxY * 0.74), r: 8 },
    { x: Math.round(maxX * 0.42), y: Math.round(maxY * 0.18), r: -7 },
  ];
  const jump = jumps[(noAttempts - 1) % jumps.length];

  runawayBtn.classList.remove("is-running");
  void runawayBtn.offsetWidth;
  runawayBtn.classList.add("is-running");
  runawayBtn.style.width = `${buttonWidth}px`;
  runawayBtn.style.left = `${jump.x}px`;
  runawayBtn.style.top = `${jump.y}px`;
  runawayBtn.style.transform = `rotate(${jump.r}deg)`;
}

function showRejectWarning() {
  coverScreen.classList.add("no-locked");
  rejectAlert.classList.remove("hidden");
}

function selectedPlannerValue(formData, key) {
  const selected = formData.get(key);
  const otherValue = formData.get(`${key}Other`)?.trim();

  if (selected === "others" && otherValue) {
    return otherValue;
  }

  return selected || "-";
}

function openMemoryCard(tile) {
  const memory = memoryStories[Number(tile.dataset.memory)];
  storyTitle.textContent = memory.title;
  storyPhoto.style.backgroundImage = `url('${memory.photo}')`;
  storyText.textContent = memory.text;
  memoryStory.classList.remove("hidden");
}

function setMusicPlaying(isPlaying) {
  musicBtn.classList.toggle("playing", isPlaying);
  playTrackBtn.setAttribute("aria-pressed", String(isPlaying));
  playTrackBtn.setAttribute("aria-label", isPlaying ? "Pause song" : "Play song");
}

function updateTrack() {
  const track = playlist[currentTrackIndex];
  bgMusic.src = track.src;
  albumCoverImage.src = track.cover;
  albumCoverImage.alt = `${track.title} album cover`;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  trackStatus.textContent = `track ${currentTrackIndex + 1} of ${playlist.length}`;
  setMusicPlaying(false);
}

async function playCurrentTrack() {
  try {
    await bgMusic.play();
    setMusicPlaying(true);
    trackStatus.textContent = `playing track ${currentTrackIndex + 1} of ${playlist.length}`;
  } catch {
    setMusicPlaying(false);
    trackStatus.textContent = `add ${playlist[currentTrackIndex].src} to play this song`;
  }
}

function changeTrack(step, shouldPlay = !bgMusic.paused) {
  currentTrackIndex = (currentTrackIndex + step + playlist.length) % playlist.length;
  updateTrack();

  if (shouldPlay) {
    playCurrentTrack();
  }
}

buildMemoryWall();
updateTrack();

openBtn.addEventListener("click", openInvitation);
rescueYesBtn.addEventListener("click", openInvitation);
homeBackBtn.addEventListener("click", returnToCover);
dateBackBtn.addEventListener("click", () => {
  dateResult.classList.add("hidden");
  dateScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

letterBackBtn.addEventListener("click", () => {
  resetLetterPage();
  letterScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

envelopeOpenBtn.addEventListener("click", () => {
  window.clearTimeout(letterRevealTimer);
  const isOpen = envelopeOpenBtn.classList.toggle("is-open");
  envelopeOpenBtn.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    letterRevealTimer = window.setTimeout(() => {
      letterReveal.classList.add("is-visible");
    }, 560);
  } else {
    letterReveal.classList.remove("is-visible");
  }
});

closeLetterReveal.addEventListener("click", resetLetterPage);

letterReveal.addEventListener("click", (event) => {
  if (event.target === letterReveal) {
    resetLetterPage();
  }
});

backBtn.addEventListener("click", () => {
  memoryStory.classList.add("hidden");
  blankScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");
});

sphere.addEventListener("click", (event) => {
  const tile = event.target.closest(".memory-tile");
  if (tile) {
    openMemoryCard(tile);
  }
});

closeMemoryStory.addEventListener("click", () => {
  memoryStory.classList.add("hidden");
});

memoryStory.addEventListener("click", (event) => {
  if (event.target === memoryStory) {
    memoryStory.classList.add("hidden");
  }
});

datePlanner.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(datePlanner);
  resultDate.textContent = formData.get("date") || "-";
  resultFood.textContent = selectedPlannerValue(formData, "food");
  resultActivity.textContent = selectedPlannerValue(formData, "activity");
  resultGift.textContent = selectedPlannerValue(formData, "gift");
  dateResult.classList.remove("hidden");
});

closeDateResult.addEventListener("click", () => {
  dateResult.classList.add("hidden");
});

dateResult.addEventListener("click", (event) => {
  if (event.target === dateResult) {
    dateResult.classList.add("hidden");
  }
});

datePlanner.querySelectorAll(".other-option input[type='text']").forEach((input) => {
  input.addEventListener("input", () => {
    input.closest(".other-option").querySelector("input[type='radio']").checked = true;
  });
});

traitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const trait = button.dataset.trait;
    const photo = traitPhotos[trait];
    if (!photo) return;

    traitImage.src = photo.src;
    traitImage.alt = photo.alt;
    traitPopover.classList.remove("hidden");
  });
});

closeTraitPopover.addEventListener("click", () => {
  traitPopover.classList.add("hidden");
});

traitPopover.addEventListener("click", (event) => {
  if (event.target === traitPopover) {
    traitPopover.classList.add("hidden");
  }
});

runawayBtn.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  noAttempts += 1;

  if (noAttempts >= 4) {
    showRejectWarning();
    return;
  }

  moveNoButton();
});

playTrackBtn.addEventListener("click", async () => {
  if (!bgMusic) return;

  if (bgMusic.paused) {
    await playCurrentTrack();
  } else {
    bgMusic.pause();
    setMusicPlaying(false);
    trackStatus.textContent = `paused track ${currentTrackIndex + 1} of ${playlist.length}`;
  }
});

prevTrackBtn.addEventListener("click", () => {
  changeTrack(-1);
});

nextTrackBtn.addEventListener("click", () => {
  changeTrack(1);
});

bgMusic.addEventListener("ended", () => {
  changeTrack(1, true);
});

featureCards.forEach((card) => {
  card.addEventListener("click", () => {
    if (card.dataset.panel === "datePanel") {
      openDatePage();
      return;
    }

    if (card.dataset.panel === "galleryPanel") {
      openBlankPage();
      return;
    }

    if (card.dataset.panel === "letterPanel") {
      openLetterPage();
      return;
    }

    openPanel(card.dataset.panel);
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.add("hidden");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});
