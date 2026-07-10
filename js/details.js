// Get IMDb ID from URL
const params = new URLSearchParams(window.location.search);
const movieID = params.get("id");

// HTML Elements
const moviePoster = document.getElementById("moviePoster");
const movieTitle = document.getElementById("movieTitle");
const moviePlot = document.getElementById("moviePlot");

const released = document.getElementById("released");
const runtime = document.getElementById("runtime");
const genre = document.getElementById("genre");
const language = document.getElementById("language");
const country = document.getElementById("country");
const director = document.getElementById("director");
const actors = document.getElementById("actors");
const awards = document.getElementById("awards");
const rating = document.getElementById("rating");

// Load movie when page opens
window.addEventListener("DOMContentLoaded", getMovieDetails);

async function getMovieDetails() {

    if (!movieID) {

        movieTitle.textContent = "Movie Not Found";
        return;

    }

    try {

        const response = await fetch(
            `${BASE_URL}?apikey=${API_KEY}&i=${movieID}&plot=full`
        );

        const movie = await response.json();

        if (movie.Response === "False") {

            movieTitle.textContent = "Movie Not Found";
            return;

        }

        displayMovie(movie);

    }

    catch (error) {

        console.log(error);

        movieTitle.textContent = "Something went wrong.";

    }

}

function displayMovie(movie) {

    moviePoster.src =
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/350x500?text=No+Image";

    moviePoster.alt = movie.Title;

    movieTitle.textContent = movie.Title;

    moviePlot.textContent = movie.Plot;

    released.textContent = movie.Released;

    runtime.textContent = movie.Runtime;

    genre.textContent = movie.Genre;

    language.textContent = movie.Language;

    country.textContent = movie.Country;

    director.textContent = movie.Director;

    actors.textContent = movie.Actors;

    awards.textContent = movie.Awards;

    rating.textContent = movie.imdbRating;

    document
        .getElementById("watchlistBtn")
        .addEventListener("click", function () {

            addMovie({

                imdbID: movie.imdbID,

                Title: movie.Title,

                Poster: movie.Poster,

                Year: movie.Year,

                Type: movie.Type

            });

        });

    document
        .getElementById("watchedBtn")
        .addEventListener("click", function () {

            addWatched({

                imdbID: movie.imdbID,

                Title: movie.Title,

                Poster: movie.Poster,

                Year: movie.Year,

                Type: movie.Type

            });

        });

}