const MOVIES = [
  {
    id: 1,
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.5,
    popularity: 99,
    duration: "2h 46m",
    genres: ["Sci-fi", "Adventure", "Action"],
    director: "Denis Villeneuve",
    cast: "Timothée Chalamet, Zendaya, Rebecca Ferguson, Javier Bardem",
    overview:
      "Paul Atreides joins the Fremen in a fight for Arrakis, torn between his love for Chani and the future only he can see.",
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    spotlight: true
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    popularity: 97,
    duration: "2h 49m",
    genres: ["Sci-fi", "Adventure", "Drama"],
    director: "Christopher Nolan",
    cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain, Michael Caine",
    overview:
      "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival as Earth becomes uninhabitable.",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    spotlight: true
  },
  {
    id: 3,
    title: "Oppenheimer",
    year: 2023,
    rating: 8.5,
    popularity: 95,
    duration: "3h 00m",
    genres: ["Drama", "History"],
    director: "Christopher Nolan",
    cast: "Cillian Murphy, Emily Blunt, Matt Damon, Robert Downey Jr.",
    overview:
      "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    spotlight: true
  },
  {
    id: 4,
    title: "Past Lives",
    year: 2023,
    rating: 7.9,
    popularity: 84,
    duration: "1h 46m",
    genres: ["Romance", "Drama"],
    director: "Celine Song",
    cast: "Greta Lee, Teo Yoo, John Magaro",
    overview:
      "Nora and Hae Sung, two deeply connected childhood friends, are wrest apart after Nora's family emigrates from South Korea. Twenty years later, they reunite for one fateful week.",
    poster: "https://image.tmdb.org/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/7gFEPIcj1EW02483585999.jpg",
    spotlight: false
  },
  {
    id: 5,
    title: "Across the Spider-Verse",
    year: 2023,
    rating: 8.6,
    popularity: 94,
    duration: "2h 20m",
    genres: ["Animation", "Action", "Adventure"],
    director: "Joaquim Dos Santos",
    cast: "Shameik Moore, Hailee Steinfeld, Oscar Isaac, Jake Johnson",
    overview:
      "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.",
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    spotlight: false
  },
  {
    id: 6,
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    popularity: 92,
    duration: "2h 12m",
    genres: ["Thriller", "Drama", "Comedy"],
    director: "Bong Joon-ho",
    cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong, Choi Woo-shik",
    overview:
      "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
    poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    spotlight: false
  },
  {
    id: 7,
    title: "The Batman",
    year: 2022,
    rating: 7.8,
    popularity: 90,
    duration: "2h 56m",
    genres: ["Action", "Drama", "Thriller"],
    director: "Matt Reeves",
    cast: "Robert Pattinson, Zoë Kravitz, Paul Dano, Colin Farrell",
    overview:
      "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg",
    spotlight: false
  },
  {
    id: 8,
    title: "A Quiet Place",
    year: 2018,
    rating: 7.5,
    popularity: 85,
    duration: "1h 30m",
    genres: ["Horror", "Sci-fi", "Drama"],
    director: "John Krasinski",
    cast: "Emily Blunt, John Krasinski, Millicent Simmonds, Noah Jupe",
    overview:
      "A family struggles for survival in a world where most humans have been killed by blind but noise-sensitive creatures.",
    poster: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/roYyPiQDQKmIKUEhO912693tSja.jpg",
    spotlight: false
  },
  {
    id: 9,
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 8.1,
    popularity: 86,
    duration: "1h 39m",
    genres: ["Comedy", "Drama"],
    director: "Wes Anderson",
    cast: "Ralph Fiennes, Tony Revolori, Saoirse Ronan, Willem Dafoe",
    overview:
      "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy under an exceptional concierge.",
    poster: "https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/nX5XotM9yprCKarRH4fzOq1VM1J.jpg",
    spotlight: false
  },
  {
    id: 10,
    title: "Spirited Away",
    year: 2001,
    rating: 8.6,
    popularity: 91,
    duration: "2h 05m",
    genres: ["Animation", "Adventure"],
    director: "Hayao Miyazaki",
    cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki",
    overview:
      "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
    poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/Ab8mkHmkYADjU7wQiOkia9BzGvS.jpg",
    spotlight: false
  }
];

const GENRES = ["All genres", "Action", "Comedy", "Drama", "Sci-fi", "Horror", "Animation", "Romance"];

// State
let activeGenre = "All genres";
let searchQuery = "";
let sortBy = "popularity";
let spotlightIndex = 0;
let previousView = "discover";
let watchlist = JSON.parse(localStorage.getItem("framefinder_watchlist") || "[]");

const spotlightMovies = MOVIES.filter((m) => m.spotlight);

// Elements
const discoverView = document.getElementById("discover-view");
const watchlistView = document.getElementById("watchlist-view");
const detailsView = document.getElementById("details-view");

const navDiscover = document.getElementById("nav-discover");
const navWatchlist = document.getElementById("nav-watchlist");
const brandLink = document.getElementById("brand-link");
const watchlistCount = document.getElementById("watchlist-count");

const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const sortSelect = document.getElementById("sort-select");
const genrePillsContainer = document.getElementById("genre-pills");

const spotlightBg = document.getElementById("spotlight-bg");
const spotlightTitle = document.getElementById("spotlight-title");
const spotlightMeta = document.getElementById("spotlight-meta");
const spotlightDesc = document.getElementById("spotlight-desc");
const spotlightDetailsBtn = document.getElementById("spotlight-details-btn");
const spotlightWatchlistBtn = document.getElementById("spotlight-watchlist-btn");
const slideCurrent = document.getElementById("slide-current");
const slideTotal = document.getElementById("slide-total");
const prevSlideBtn = document.getElementById("prev-slide");
const nextSlideBtn = document.getElementById("next-slide");

const catalogTitle = document.getElementById("catalog-title");
const catalogSubtitle = document.getElementById("catalog-subtitle");
const moviesGrid = document.getElementById("movies-grid");
const emptySearch = document.getElementById("empty-search");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const watchlistGrid = document.getElementById("watchlist-grid");
const emptyWatchlist = document.getElementById("empty-watchlist");
const backToDiscoverBtn = document.getElementById("back-to-discover-btn");
const exploreMoviesBtn = document.getElementById("explore-movies-btn");

const detailsContainer = document.getElementById("details-container");
const detailsBackBtn = document.getElementById("details-back-btn");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function saveWatchlist() {
  localStorage.setItem("framefinder_watchlist", JSON.stringify(watchlist));
  watchlistCount.textContent = watchlist.length;
}

function isInWatchlist(movieId) {
  return watchlist.includes(movieId);
}

function toggleWatchlist(movieId) {
  const movie = MOVIES.find((m) => m.id === movieId);
  if (!movie) return;

  if (isInWatchlist(movieId)) {
    watchlist = watchlist.filter((id) => id !== movieId);
    showToast(`Removed "${movie.title}" from Watchlist`);
  } else {
    watchlist.push(movieId);
    showToast(`Added "${movie.title}" to Watchlist`);
  }

  saveWatchlist();
  renderSpotlight();
  renderMovies();
  renderWatchlist();
}

// Navigation Views
function switchView(viewName) {
  discoverView.classList.add("hidden");
  watchlistView.classList.add("hidden");
  detailsView.classList.add("hidden");

  navDiscover.classList.remove("active");
  navWatchlist.classList.remove("active");

  if (viewName === "discover") {
    discoverView.classList.remove("hidden");
    navDiscover.classList.add("active");
    previousView = "discover";
  } else if (viewName === "watchlist") {
    watchlistView.classList.remove("hidden");
    navWatchlist.classList.add("active");
    previousView = "watchlist";
    renderWatchlist();
  } else if (viewName === "details") {
    detailsView.classList.remove("hidden");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Spotlight
function renderSpotlight() {
  const movie = spotlightMovies[spotlightIndex];
  if (!movie) return;

  spotlightBg.style.backgroundImage = `url("${movie.backdrop}")`;
  spotlightTitle.textContent = movie.title;
  spotlightMeta.innerHTML = `
    <span class="rating-inline">★ ${movie.rating.toFixed(1)}</span>
    <span>•</span>
    <span>${movie.year}</span>
    <span>•</span>
    <span>${movie.duration}</span>
    <span>•</span>
    <span>${movie.genres.slice(0, 2).join(" / ")}</span>
  `;
  spotlightDesc.textContent = movie.overview;

  slideCurrent.textContent = String(spotlightIndex + 1).padStart(2, "0");
  slideTotal.textContent = String(spotlightMovies.length).padStart(2, "0");

  const saved = isInWatchlist(movie.id);
  spotlightWatchlistBtn.textContent = saved ? "✓ In Watchlist" : "+ Watchlist";
  spotlightWatchlistBtn.classList.toggle("saved", saved);

  spotlightDetailsBtn.onclick = () => openMovieDetails(movie.id);
  spotlightWatchlistBtn.onclick = () => toggleWatchlist(movie.id);
}

// Genre Pills
function renderGenrePills() {
  genrePillsContainer.innerHTML = "";
  GENRES.forEach((genre) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = genre === activeGenre ? "genre-pill active" : "genre-pill";
    btn.textContent = genre;
    btn.addEventListener("click", () => {
      activeGenre = genre;
      renderGenrePills();
      renderMovies();
    });
    genrePillsContainer.appendChild(btn);
  });
}

// Card Factory
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const saved = isInWatchlist(movie.id);
  card.innerHTML = `
    <div class="poster-wrap">
      <img src="${movie.poster}" alt="${movie.title}" loading="lazy" />
      <div class="rating-badge"><span>★</span> ${movie.rating.toFixed(1)}</div>
      <button class="bookmark-btn ${saved ? "saved" : ""}" type="button" title="${
        saved ? "Remove from Watchlist" : "Add to Watchlist"
      }">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="${
          saved ? "currentColor" : "none"
        }" stroke="currentColor" stroke-width="2.2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
    <h3 class="movie-title">${movie.title}</h3>
    <p class="movie-sub">${movie.year} &nbsp;•&nbsp; ${movie.genres.slice(0, 2).join(" / ")}</p>
  `;

  card.querySelector(".bookmark-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleWatchlist(movie.id);
  });

  card.addEventListener("click", () => openMovieDetails(movie.id));
  return card;
}

// Movies Catalog
function renderMovies() {
  const q = searchQuery.toLowerCase();

  let filtered = MOVIES.filter((movie) => {
    const matchesGenre = activeGenre === "All genres" || movie.genres.includes(activeGenre);
    const matchesQuery =
      !q ||
      movie.title.toLowerCase().includes(q) ||
      movie.director.toLowerCase().includes(q) ||
      movie.cast.toLowerCase().includes(q) ||
      movie.genres.some((g) => g.toLowerCase().includes(q));
    return matchesGenre && matchesQuery;
  });

  filtered.sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "year") return b.year - a.year;
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return b.popularity - a.popularity;
  });

  if (q) {
    catalogTitle.innerHTML = `Search results for "${searchQuery}"`;
    catalogSubtitle.textContent = `${filtered.length} movie(s) found`;
  } else {
    catalogTitle.innerHTML = `<span class="trend-icon">↗</span> Trending now`;
    catalogSubtitle.textContent = "See what everyone's watching.";
  }

  moviesGrid.innerHTML = "";
  if (filtered.length === 0) {
    emptySearch.classList.remove("hidden");
  } else {
    emptySearch.classList.add("hidden");
    filtered.forEach((movie) => moviesGrid.appendChild(createMovieCard(movie)));
  }
}

// Watchlist Page
function renderWatchlist() {
  const savedMovies = MOVIES.filter((m) => watchlist.includes(m.id));
  watchlistGrid.innerHTML = "";

  if (savedMovies.length === 0) {
    emptyWatchlist.classList.remove("hidden");
  } else {
    emptyWatchlist.classList.add("hidden");
    savedMovies.forEach((movie) => watchlistGrid.appendChild(createMovieCard(movie)));
  }
}

// Movie Details Page
function openMovieDetails(movieId) {
  const movie = MOVIES.find((m) => m.id === movieId);
  if (!movie) return;

  const saved = isInWatchlist(movie.id);
  detailsContainer.innerHTML = `
    <img class="details-poster" src="${movie.poster}" alt="${movie.title}" />
    <div class="details-info">
      <p class="spotlight-tag"><span></span> FEATURED FILM</p>
      <h1>${movie.title}</h1>
      <div class="details-meta">
        <span class="rating-inline">★ ${movie.rating.toFixed(1)}</span>
        <span>•</span>
        <span>${movie.year}</span>
        <span>•</span>
        <span>${movie.duration}</span>
        <span>•</span>
        <span>${movie.genres.join(" / ")}</span>
      </div>
      <p class="details-overview">${movie.overview}</p>
      <div class="details-credits">
        <p><span>Director:</span> ${movie.director}</p>
        <p><span>Cast:</span> ${movie.cast}</p>
      </div>
      <button id="detail-watchlist-btn" class="btn-primary" type="button">
        ${saved ? "✓ Saved in Watchlist" : "+ Add to Watchlist"}
      </button>
    </div>
  `;

  document.getElementById("detail-watchlist-btn").addEventListener("click", () => {
    toggleWatchlist(movie.id);
    openMovieDetails(movie.id);
  });

  switchView("details");
}

// Events
navDiscover.addEventListener("click", () => switchView("discover"));
brandLink.addEventListener("click", (e) => {
  e.preventDefault();
  switchView("discover");
});
navWatchlist.addEventListener("click", () => switchView("watchlist"));
backToDiscoverBtn.addEventListener("click", () => switchView("discover"));
exploreMoviesBtn.addEventListener("click", () => switchView("discover"));
detailsBackBtn.addEventListener("click", () => switchView(previousView));

prevSlideBtn.addEventListener("click", () => {
  spotlightIndex = (spotlightIndex - 1 + spotlightMovies.length) % spotlightMovies.length;
  renderSpotlight();
});

nextSlideBtn.addEventListener("click", () => {
  spotlightIndex = (spotlightIndex + 1) % spotlightMovies.length;
  renderSpotlight();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  clearSearchBtn.classList.toggle("hidden", !searchQuery);
  if (!discoverView.classList.contains("hidden") === false) {
    switchView("discover");
  }
  renderMovies();
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.classList.add("hidden");
  renderMovies();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
});

sortSelect.addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderMovies();
});

resetFiltersBtn.addEventListener("click", () => {
  activeGenre = "All genres";
  searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  renderGenrePills();
  renderMovies();
});

// Init
saveWatchlist();
renderSpotlight();
renderGenrePills();
renderMovies();