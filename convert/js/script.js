"use strict";

/* ============ 1. DONNÉES ============ */
// Une unité = un nom, un symbole et deux fonctions :
//   vers(v)   : convertit v dans l'unité « pivot » de la catégorie
//   depuis(v) : convertit une valeur du pivot vers cette unité
const lineaire = (nom, symbole, facteur) => ({
  nom,
  symbole,
  vers: (v) => v * facteur,
  depuis: (v) => v / facteur,
});

// Taux indicatifs : 1 unité étrangère = X dinars (TND). À mettre à jour.
const TAUX_EN_TND = { EUR: 3.4, USD: 2.95, GBP: 3.9 };

const CATEGORIES = {
  longueur: { // pivot : le mètre
    m: lineaire("Mètre", "m", 1),
    km: lineaire("Kilomètre", "km", 1000),
    cm: lineaire("Centimètre", "cm", 0.01),
    mm: lineaire("Millimètre", "mm", 0.001),
    mile: lineaire("Mile", "mi", 1609.344),
    pied: lineaire("Pied", "ft", 0.3048),
    pouce: lineaire("Pouce", "in", 0.0254),
  },
  masse: { // pivot : le kilogramme
    kg: lineaire("Kilogramme", "kg", 1),
    g: lineaire("Gramme", "g", 0.001),
    t: lineaire("Tonne", "t", 1000),
    lb: lineaire("Livre", "lb", 0.45359237),
    oz: lineaire("Once", "oz", 0.028349523125),
  },
  temperature: { // pivot : le degré Celsius (les formules ne sont pas proportionnelles)
    c: { nom: "Celsius", symbole: "°C", vers: (v) => v, depuis: (v) => v },
    f: { nom: "Fahrenheit", symbole: "°F", vers: (v) => (v - 32) * 5 / 9, depuis: (v) => v * 9 / 5 + 32 },
    k: { nom: "Kelvin", symbole: "K", vers: (v) => v - 273.15, depuis: (v) => v + 273.15 },
  },
  devises: { // pivot : le dinar tunisien
    TND: lineaire("Dinar tunisien", "TND", 1),
    EUR: lineaire("Euro", "EUR", TAUX_EN_TND.EUR),
    USD: lineaire("Dollar américain", "USD", TAUX_EN_TND.USD),
    GBP: lineaire("Livre sterling", "GBP", TAUX_EN_TND.GBP),
  },
};

/* ============ 2. ÉLÉMENTS DU DOM ============ */
const navCategories = document.getElementById("categories");
const formulaire = document.getElementById("formulaire");
const champValeur = document.getElementById("valeur");
const selectDepart = document.getElementById("unite-depart");
const selectArrivee = document.getElementById("unite-arrivee");
const boutonInverser = document.getElementById("inverser");
const zoneErreur = document.getElementById("erreur");
const zoneResultat = document.getElementById("resultat");

let categorieCourante = "longueur";

/* ============ 3. FONCTIONS ============ */
// Remplit les deux listes déroulantes avec les unités de la catégorie courante.
function remplirUnites() {
  const unites = CATEGORIES[categorieCourante];
  [selectDepart, selectArrivee].forEach((select) => {
    select.innerHTML = "";
    for (const [code, unite] of Object.entries(unites)) {
      select.add(new Option(`${unite.nom} (${unite.symbole})`, code));
    }
  });
  selectDepart.selectedIndex = 0;
  selectArrivee.selectedIndex = 1;
}

// Nombre lisible : séparateur de milliers, virgule décimale, arrondi.
function formater(nombre) {
  const options = Math.abs(nombre) < 1 && nombre !== 0
    ? { maximumSignificantDigits: 4 }
    : { maximumFractionDigits: 4 };
  return new Intl.NumberFormat("fr-FR", options).format(nombre);
}

function afficherErreur(message) {
  zoneErreur.textContent = message;
  champValeur.setAttribute("aria-invalid", "true");
  zoneResultat.textContent = "—";
}

function convertir() {
  // 1. Lire et nettoyer la saisie (la virgule est acceptée comme séparateur décimal)
  const texte = champValeur.value.trim().replace(",", ".");

  // 2. Valider : vide, non numérique, ou trop grand
  if (texte === "") {
    afficherErreur("Veuillez saisir une valeur.");
    return;
  }
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(texte) || !Number.isFinite(Number(texte))) {
    afficherErreur("La valeur doit être un nombre, par exemple 12,5.");
    return;
  }
  const valeur = Number(texte);

  // 3. Convertir en passant par le pivot : départ -> pivot -> arrivée
  const unites = CATEGORIES[categorieCourante];
  const depart = unites[selectDepart.value];
  const arrivee = unites[selectArrivee.value];
  const pivot = depart.vers(valeur);

  if (categorieCourante === "temperature" && pivot < -273.15 - 1e-9) {
    afficherErreur("Cette température est inférieure au zéro absolu.");
    return;
  }
  const resultat = arrivee.depuis(pivot);

  // 4. Afficher
  zoneErreur.textContent = "";
  champValeur.removeAttribute("aria-invalid");
  zoneResultat.textContent =
    `${formater(valeur)} ${depart.symbole} = ${formater(resultat)} ${arrivee.symbole}`;
}

/* ============ 4. ÉVÉNEMENTS ============ */
// Résultat dynamique : on reconvertit à chaque changement.
champValeur.addEventListener("input", convertir);
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);

// Évite le rechargement de la page quand on appuie sur Entrée.
formulaire.addEventListener("submit", (evenement) => evenement.preventDefault());

// Changement de catégorie (délégation d'événement sur la barre d'onglets).
navCategories.addEventListener("click", (evenement) => {
  const bouton = evenement.target.closest("button[data-categorie]");
  if (!bouton) return;

  categorieCourante = bouton.dataset.categorie;
  navCategories.querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b === bouton));
  });
  remplirUnites();
  if (champValeur.value.trim() !== "") convertir();
});

// Inversion des deux unités.
boutonInverser.addEventListener("click", () => {
  [selectDepart.value, selectArrivee.value] = [selectArrivee.value, selectDepart.value];
  if (champValeur.value.trim() !== "") convertir();
});

/* ============ 5. INITIALISATION ============ */
remplirUnites();
