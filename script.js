document.addEventListener("DOMContentLoaded", function () {

  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  // Fonction qui génère une couleur aléatoire
  function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  // Événement clic sur le bouton
  button.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
  });

});
