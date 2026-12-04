function checkMovieEntrance(age, withAdult, rating) {
  if (rating === "TP") {
    console.log("Puede entrar")
  } else if (rating === "+12" && (age >= 12 || (age >= 7 && withAdult))) {
    console.log("puede entrar")
  } else if (rating === "+16" && age >= 16) {
    console.log("puede entrar")
  } else if (rating === "+18" && age >= 18) {
    console.log("puede entrar")
  } else if (
    rating !== "TP" &&
    rating !== "+12" &&
    rating !== "+16" &&
    rating !== "+18"
  ) {
    console.log("clasificación desconocida")
  } else {
    console.log("No puede entrar")
  }
}
checkMovieEntrance(10, false, '+18')