const watchedContainer = document.getElementById("watchedContainer");
const watchedTitle = document.getElementById("watchedTitle");

displayWatched();

function displayWatched() {

    const watched = getWatched();
    watchedTitle.textContent = `✔ My Watched Movies (${watched.length})`;

    if (watched.length === 0) {

        watchedContainer.innerHTML = `

            <div class="empty">

                 No watched movies yet.

            </div>

        `;

        return;
    }

    watchedContainer.innerHTML = "";

    watched.forEach(movie => {

        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Image";

        watchedContainer.innerHTML += `

        <div class="movie-card">

            <img src="${poster}" alt="${movie.Title}">

            <div class="movie-info">

                <span class="badge">✔ Watched</span>

                <h3>${movie.Title}</h3>

                <p>📅 ${movie.Year}</p>

                <p>🗓 Watched on: ${movie.watchedDate}</p>

                <div class="movie-buttons">

                    <button
                        class="details-btn"
                        onclick="viewDetails('${movie.imdbID}')">

                        Details

                    </button>

                    <button
                        class="remove-btn"
                        onclick="removeWatched('${movie.imdbID}')">

                        Remove

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

function removeWatched(id) {

    let watched = getWatched();

    watched = watched.filter(movie => movie.imdbID !== id);

    saveWatched(watched);

    displayWatched();

}

function viewDetails(id) {

    window.location.href = `details.html?id=${id}`;

}