let apiKey = "2115c58d";

let searchInput = document.querySelector(".search-input");
let searchButton = document.querySelector(".search-button");

let poster = document.getElementById("poster");
let title = document.getElementById("title");
let rating = document.getElementById("Rating");
let release = document.getElementById("release");
let actors = document.getElementById("actors");
let genre = document.getElementById("genere");
let summary = document.getElementById("summary");
let awards = document.getElementById("awards");
let boxoffice = document.getElementById("boxoffice");
let pg = document.getElementById("pg");

// Event listeners
searchInput.addEventListener("keypress", e => {
    if (e.key === "Enter") apiCall(searchInput.value);
});

searchButton.addEventListener("click", () => {
    apiCall(searchInput.value);
});

function apiCall(movieTitle) {
    if (!movieTitle) return;

    fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(movieTitle)}&apikey=${apiKey}&plot=full`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === "True") {
                poster.src = data.Poster !== "N/A" ? data.Poster : "";
                title.textContent = data.Title;
                rating.textContent = `IMDb Rating: ${data.imdbRating}`;
                release.textContent = `Released: ${data.Released}`;
                actors.textContent = `Actors: ${data.Actors}`;
                genre.textContent = `Genre: ${data.Genre}`;
                summary.textContent = `Plot: ${data.Plot}`;
                awards.textContent = `Awards: ${data.Awards}`;
                boxoffice.textContent = `Box Office: ${data.BoxOffice}`;
                pg.textContent= `Rated; ${data.Rated}`;
            } else {
                poster.src = "";
                title.textContent = "Movie not found!";
                rating.textContent = "";
                release.textContent = "";
                actors.textContent = "";
                genre.textContent = "";
                summary.textContent = "";
                awards.textContent = "";
                boxoffice.textContent = "";
            }
        })
        .catch(err => console.error("Error fetching movie:", err));
}
