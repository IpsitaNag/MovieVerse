const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const suggestions = document.getElementById("suggestions");
const movieContainer = document.getElementById("trendingMovies");

// Search when button is clicked
searchBtn.addEventListener("click", searchMovie);

// Search when Enter key is pressed
searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        searchMovie();
    }
});
searchInput.addEventListener("input", showSuggestions);

async function searchMovie() {

    const movieName = searchInput.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name.");
        return;
    }

    movieContainer.innerHTML = "<h2>Loading...</h2>";

    try {

        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`);

        const data = await response.json();

        console.log(data);

        if (data.Response === "False") {
            movieContainer.innerHTML = `<h2>${data.Error}</h2>`;
            return;
        }

        displayMovies(data.Search);

    } catch (error) {

        console.error(error);

        movieContainer.innerHTML = "<h2>Something went wrong!</h2>";

    }
}

function displayMovies(movies) {

    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image";

        movieContainer.innerHTML += `

        <div class="movie-card">

            <img src="${poster}" alt="${movie.Title}">

            <div class="movie-info">

                <h3>${movie.Title}</h3>

                <p>📅 ${movie.Year}</p>

                <p>🎬 ${movie.Type}</p>

                <div class="movie-buttons">

                    <button
                        class="watch-btn"
                        onclick="addMovieToWatchlist('${movie.imdbID}')">

                        Watchlist

                    </button>

                    <button
                        class="details-btn"
                        onclick="viewDetails('${movie.imdbID}')">

                        Details

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

function viewDetails(id) {

    window.location.href = `details.html?id=${id}`;

}

function addToWatchlist(id){

    alert("Added to Watchlist : " + id);

}

async function addMovieToWatchlist(id) {

    try {

        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}`);

        const movie = await response.json();

        addMovie({
            imdbID: movie.imdbID,
            Title: movie.Title,
            Poster: movie.Poster,
            Year: movie.Year,
            Type: movie.Type
        });

    } catch (error) {

        console.log(error);

    }

}

async function showSuggestions(){

    const keyword = searchInput.value.trim();

    if(keyword.length < 2){

        suggestions.style.display = "none";

        return;

    }

    try{

        const response = await fetch(
            `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(keyword)}`
        );

        const data = await response.json();

        if(data.Response==="False"){

            suggestions.style.display="none";

            return;

        }

        suggestions.innerHTML="";

        data.Search.slice(0,5).forEach(movie=>{

            suggestions.innerHTML += `

            <div
                class="suggestion-item"
                onclick="selectMovie('${movie.Title.replace(/'/g, "\\'")}')">

                ${movie.Title} (${movie.Year})

            </div>

            `;

        });

        suggestions.style.display="block";

    }

    catch(error){

        console.log(error);

    }

}

function selectMovie(title){

    searchInput.value = title;

    suggestions.style.display = "none";

    searchMovie();

}

document.addEventListener("click",function(e){

    if(!e.target.closest(".search-box")){

        suggestions.style.display="none";

    }

});

