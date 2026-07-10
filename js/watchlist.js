const watchlistContainer = document.getElementById("watchlistContainer");
const watchlistTitle = document.getElementById("watchlistTitle");

showWatchlist();

function showWatchlist() {

    const watchlist = getWatchlist();
    watchlistTitle.textContent = `❤️ My Watchlist (${watchlist.length})`;

    if (watchlist.length === 0) {

        watchlistContainer.innerHTML = `

        <div class="empty">

            Your Watchlist is Empty.

        </div>

        `;

        return;

    }

    watchlistContainer.innerHTML = "";

    watchlist.forEach(movie => {

        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image";

        watchlistContainer.innerHTML += `

        <div class="movie-card">

            <img src="${poster}" alt="${movie.Title}">

            <div class="movie-info">

                <h3>${movie.Title}</h3>

                <p>📅 ${movie.Year}</p>

                <div class="movie-buttons">

                    <button
    class="details-btn"
    data-id="${movie.imdbID}">

    Details

</button>

                    <button
                        class="remove-btn"
                        onclick="removeMovie('${movie.imdbID}')">

                        Remove

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

document.addEventListener("click", function (e) {

    if (e.target.classList.contains("details-btn")) {

        const id = e.target.dataset.id;

        window.location.href = `details.html?id=${id}`;

    }

});

function removeMovie(id) {

    let watchlist = getWatchlist();

    watchlist = watchlist.filter(movie => movie.imdbID !== id);

    saveWatchlist(watchlist);

    showWatchlist();

}