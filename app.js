
const APP_NAME = "ANDROID PC GAMING";

const games = [
  {
    title: "Grand Theft Auto V",
    genre: "Open World",
    platform: "PC"
  },
  {
    title: "Cyberpunk 2077",
    genre: "Action RPG",
    platform: "PC"
  },
  {
    title: "Red Dead Redemption 2",
    genre: "Adventure",
    platform: "PC"
  }
];

console.log(APP_NAME + " loaded!");

function searchGames(query) {
  return games.filter(game =>
    game.title.toLowerCase().includes(query.toLowerCase())
  );
}

function showGames() {
  return games;
}
