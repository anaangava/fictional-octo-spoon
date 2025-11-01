let myFavoriteFilm = {
    title: "Любовь и голуби",
    releaseYear: 1984,
    director: "Владимир Меньшов",
    country: "СССР"
};

myFavoriteFilm["boxOffice"] = 20000000;

myFavoriteFilm.sayTitle = function() {
    console.log(this.title);
};

delete myFavoriteFilm.releaseYear;

console.log(myFavoriteFilm);



