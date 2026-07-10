// ==========================================
// WATCHLIST
// ==========================================

// Get Watchlist
function getWatchlist() {
    return JSON.parse(localStorage.getItem("watchlist")) || [];
}

// Save Watchlist
function saveWatchlist(watchlist) {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

// Check if movie exists in Watchlist
function movieExists(id) {
    const watchlist = getWatchlist();
    return watchlist.some(movie => movie.imdbID === id);
}

// Add Movie to Watchlist
function addMovie(movie) {

    if (movieExists(movie.imdbID)) {
       showToast("Movie already exists in Watchlist.","info");
        return;
    }

    const watchlist = getWatchlist();

    watchlist.push(movie);

    saveWatchlist(watchlist);

    showToast("❤️ Movie added to Watchlist");
}

// Remove Movie from Watchlist
function removeFromWatchlist(id) {

    const watchlist = getWatchlist().filter(movie => movie.imdbID !== id);

    saveWatchlist(watchlist);

}

// ==========================================
// WATCHED
// ==========================================

// Get Watched Movies
function getWatched() {
    return JSON.parse(localStorage.getItem("watched")) || [];
}

// Save Watched Movies
function saveWatched(watched) {
    localStorage.setItem("watched", JSON.stringify(watched));
}

// Check if movie already exists
function watchedExists(id) {

    const watched = getWatched();

    return watched.some(movie => movie.imdbID === id);

}

// Add Movie to Watched
function addWatched(movie) {

    if (watchedExists(movie.imdbID)) {

        showToast("Movie already marked as Watched.","info");

        return;

    }

    const watched = getWatched();

    movie.watchedDate = new Date().toLocaleDateString();

    watched.push(movie);

    saveWatched(watched);

    // Remove from Watchlist automatically
    removeFromWatchlist(movie.imdbID);

    showToast("✔ Movie marked as Watched");

}