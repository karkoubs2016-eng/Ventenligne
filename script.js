function afficherChoix() {
  var choix = document.getElementById("choix").value;
  var resultat = document.getElementById("resultat");

  if (choix == "1") {
    resultat.innerHTML = "Tu as choisi : Produit 1 - 50 DT";
    resultat.style.color = "blue";
  }
  else if (choix == "2") {
    resultat.innerHTML = "Tu as choisi : Produit 2 - 80 DT";
    resultat.style.color = "green";
  }
  else if (choix == "3") {
    resultat.innerHTML = "Tu as choisi : Produit 3 - 120 DT";
    resultat.style.color = "red";
  }
}
