// -------------------- MOVIE DETAILS --------------------

const movieDetails = {
    "The Dark Knight": {
        image: "images/dark-knight.jpg",
        year: "2008",
        genre: "Action, Crime",
        rating: "9.0"
    },

    "Inception": {
        image: "images/inception.jpg",
        year: "2010",
        genre: "Sci-Fi, Action",
        rating: "8.8"
    },

    "Interstellar": {
        image: "images/interstellar.jpg",
        year: "2014",
        genre: "Sci-Fi, Drama",
        rating: "8.7"
    },

    "Oppenheimer": {
        image: "images/oppenheimer.jpg",
        year: "2023",
        genre: "Biography, Drama",
        rating: "8.3"
    }
};


// -------------------- MORE INFO POPUP --------------------

const movieModal = document.getElementById("movieModal");
const closeBtn = document.querySelector(".close-btn");

const modalTitle = document.getElementById("modalTitle");
const modalYear = document.getElementById("modalYear");
const modalDescription = document.getElementById("modalDescription");
const modalImage = document.getElementById("modalImage");

const moreInfoBtns = document.querySelectorAll(
    ".more-info-btn, .tv-more-info"
);

moreInfoBtns.forEach(function(btn) {

    btn.addEventListener("click", function() {

        const title = btn.dataset.title;

        modalTitle.textContent = title;
        modalYear.textContent = btn.dataset.year || "";
        modalDescription.textContent = btn.dataset.description || "";

        modalImage.src = btn.dataset.image || "";
        modalImage.alt = title;

        modalImage.style.display = btn.dataset.image ? "block" : "none";

        movieModal.style.display = "flex";

    });

});


// Close using X button

closeBtn.addEventListener("click", function() {
    movieModal.style.display = "none";
});


// Close by clicking outside popup

movieModal.addEventListener("click", function(event) {

    if (event.target === movieModal) {
        movieModal.style.display = "none";
    }

});


// Close using Escape key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        movieModal.style.display = "none";
    }

});


// -------------------- SEARCH FUNCTIONALITY --------------------

const movieSearch = document.getElementById("movieSearch");

const searchableCards = document.querySelectorAll(
    ".trending .movie-card, .popular .movie-card, .tv-card"
);

const noResults = document.getElementById("noResults");

movieSearch.addEventListener("input", function() {

    const searchValue = movieSearch.value.toLowerCase().trim();

    let found = false;

    searchableCards.forEach(function(card) {

        const movieName = card.querySelector("h3").textContent.toLowerCase();

        if (movieName.includes(searchValue)) {

            card.style.display = "";
            found = true;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display = found ? "none" : "block";

});


// -------------------- MY LIST --------------------

let myMovies = [];

try {

    myMovies = JSON.parse(localStorage.getItem("myMovies")) || [];

    if (!Array.isArray(myMovies)) {
        myMovies = [];
    }

} catch (error) {

    myMovies = [];

}

const addListBtns = document.querySelectorAll(".add-list-btn");

const myListContainer = document.getElementById("myListContainer");


// Save movies in browser storage

function saveMyList() {

    localStorage.setItem("myMovies", JSON.stringify(myMovies));

}


// Display My List

function displayMyList() {

    myListContainer.innerHTML = "";

    if (myMovies.length === 0) {

        myListContainer.innerHTML =
            '<p class="empty-list">Your My List is empty.</p>';

        return;

    }

    myMovies.forEach(function(movieName) {

        const movie = movieDetails[movieName];

        if (!movie) {
            return;
        }

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movieName}">

            <h3>${movieName}</h3>

            <p class="movie-year">
                ${movie.year} | ${movie.genre}
            </p>

            <p class="movie-rating">
                ⭐ ${movie.rating}/10
            </p>

            <button class="remove-list-btn">
                Remove
            </button>
        `;

        const removeBtn = card.querySelector(".remove-list-btn");

        removeBtn.addEventListener("click", function() {

            myMovies = myMovies.filter(function(name) {
                return name !== movieName;
            });

            saveMyList();

            displayMyList();

        });

        myListContainer.appendChild(card);

    });

}


// Add movie buttons

addListBtns.forEach(function(btn) {

    btn.addEventListener("click", function() {

        const movieName = btn.dataset.title;

        if (!movieDetails[movieName]) {

            alert("Movie details not found.");

            return;

        }

        if (!myMovies.includes(movieName)) {

            myMovies.push(movieName);

            saveMyList();

            displayMyList();

            alert(movieName + " added to My List!");

        } else {

            alert(movieName + " is already in My List!");

        }

    });

});


// Display saved movies when page loads

displayMyList();


// -------------------- WATCH NOW --------------------

const watchNowBtn = document.getElementById("watchNowBtn");

watchNowBtn.addEventListener("click", function() {

    window.open(
        "https://www.youtube.com/watch?v=EXeTwQWrcwY",
        "_blank",
        "noopener,noreferrer"
    );

});