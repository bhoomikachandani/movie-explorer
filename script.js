const API_KEY = "YOUR_ACTUAL_KEY";
const API_URL = "YOUR_ACTUAL_API_URL";
const movieContainer = document.querySelector("#movieContainer");

const searchInput = document.querySelector("#searchInput");
const genreFilter = document.querySelector("#genreFilter");
const sortFilter = document.querySelector("#sortFilter");

async function getGenres() {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`,
    );

    if (!response.ok) {
      throw new Error("No genres found!");
    }

    const data = await response.json();

    data.genres.forEach(function (genre) {
      let option = document.createElement("option");
      option.value = genre.id;
      option.textContent = genre.name;
      genreFilter.appendChild(option);
    });
  } catch (error) {
    genreFilter.innerHTML = '<option value="">Genres unavailable</option>';
    console.log(error);
  }
}

getGenres();

function displayMovies(movies) {
  movieContainer.innerHTML = "";

  if (movies.length === 0) {
    movieContainer.textContent = "No movies found!";
    return;
  }

  movies.forEach(function (movie) {
    let div = document.createElement("div");
    div.classList.add("movie-card");
    div.innerHTML = `<h2>${movie.title}</h2>
        <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title} poster" loading="lazy">
        <p>Rating: ${movie.vote_average.toFixed(1)}</p>
        <p>Release Date: ${movie.release_date}</p>
        <p>Overview: ${movie.overview}</p>
    `;
    movieContainer.appendChild(div);
  });
}

async function getMovies() {
  try {
    movieContainer.textContent = "Loading movies...";

    const response = await fetch(`${API_URL}?api_key=${API_KEY}`);

    if (!response.ok) {
      throw new Error("Failed to fetch Movie!");
    }

    const data = await response.json();

    const movies = data.results;
    displayMovies(movies);

    function applyFilters() {
      let searchValue = searchInput.value.trim().toLowerCase();
      let selectedGenre = genreFilter.value;

      let filteredMovies = movies.filter(function (movie) {
        return (
          movie.title.toLowerCase().includes(searchValue) &&
          (selectedGenre === "" ||
            movie.genre_ids.includes(Number(selectedGenre)))
        );
      });

      if (sortFilter.value === "rating") {
        filteredMovies.sort((a, b) => b.vote_average - a.vote_average);
      }

      displayMovies(filteredMovies);
    }

    searchInput.addEventListener("input", applyFilters);
    genreFilter.addEventListener("change", applyFilters);
    sortFilter.addEventListener("change", applyFilters);

  } catch (error) {
    movieContainer.textContent = "Oops! Failed to load movies. Please try again.";
    console.log(error.message);
  }
}
getMovies();
