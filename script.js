const cards = [
  {
    title: "Carteleria",
    description: "Descripción breve del producto.",
    image: "img/carteleria.jpg",
  },
  {
    title: "Corporeas",
    description: "Descripción breve del producto.",
    image: "img/corporeas.jpg",
  },
  {
    title: "Gigantografías",
    description: "Descripción breve del producto.",
    image: "img/gigantografia.jpg",
  },
  {
    title: "Serigrafia",
    description: "Descripción breve del producto.",
    image: "img/serigrafia.png",
  },
  {
    title: "Sublimacion",
    description: "Descripción breve del producto.",
    image: "img/sublimacion.jpg",
  },
  {
    title: "Vinilos de corte",
    description: "Vinilos de corte",
    image: "img/vinilos.jpg",
  }
];

const cardContainer = document.getElementById("cards");

cards.forEach(card => {
  const cardElement = document.createElement("div");
  cardElement.classList.add("card");

  const imageElement = document.createElement("img");
  imageElement.src = card.image;
  imageElement.alt = card.title;

  const titleElement = document.createElement("h3"); // Cambiado a h3 por semántica
  titleElement.textContent = card.title;

  const descriptionElement = document.createElement("p");
  descriptionElement.textContent = card.description;

  cardElement.appendChild(imageElement);
  cardElement.appendChild(titleElement);
  cardElement.appendChild(descriptionElement);

  cardContainer.appendChild(cardElement);
});

// --- LÓGICA DEL MENÚ DESPLEGABLE ---
const menuToggleBtn = document.getElementById('menu-toggle');
const dropdownMenu = document.getElementById('dropdown-menu');

menuToggleBtn.addEventListener('click', () => {
  // toggle() agrega la clase si no está, y la quita si ya está.
  dropdownMenu.classList.toggle('hidden');
});