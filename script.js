

  // --- DATOS DE PRODUCTOS ---
const cards = [
  {
    title: "Carteleria",
    description: "Carteles comerciales, letreros luminosos y señalética interior/exterior.",
    image: "img/carteleria.jpg",
  },
  {
    title: "Corpóreas",
    description: "Letras y logos en 3D de polifán, acrílico, metal o madera.",
    image: "img/corporeas.jpg",
  },
  {
    title: "Gigantografías",
    description: "Impresiones de gran formato en lona, vinilo o papel mesh.",
    image: "img/gigantografia.jpg",
  },
  {
    title: "Serigrafía",
    description: "Impresión textil y sobre materiales rígidos para merchandising.",
    image: "img/serigrafia.png",
  },
  {
    title: "Sublimación",
    description: "Personalización de tazas, remeras, gorras y más.",
    image: "img/sublimacion.jpg",
  },
  {
    title: "Vinilos de Corte",
    description: "Decoración de vidrieras, vehículos y paredes con vinilo autoadhesivo.",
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

  const contentElement = document.createElement("div");
  contentElement.classList.add("card-content");

  const titleElement = document.createElement("h3");
  titleElement.textContent = card.title;

  const descriptionElement = document.createElement("p");
  descriptionElement.textContent = card.description;

  contentElement.appendChild(titleElement);
  contentElement.appendChild(descriptionElement);

  cardElement.appendChild(imageElement);
  cardElement.appendChild(contentElement);

  cardContainer.appendChild(cardElement);
});

const menuToggleBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggleBtn.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('show');
        }
    });
});



const linkInicio = document.getElementById('link-inicio');
const linkMateriales = document.getElementById('link-materiales');
const contenedorInicio = document.getElementById('contenedor-inicio');
const contenedorMateriales = document.getElementById('contenedor-materiales');

function cambiarSeccion(seccionAMostrar, seccionAOcultar, enlaceActivo, enlaceInactivo) {
    seccionAMostrar.classList.remove('hidden');
    seccionAOcultar.classList.add('hidden');

    enlaceActivo.classList.add('active');
    enlaceInactivo.classList.remove('active');
}

linkInicio.addEventListener('click', (event) => {
    event.preventDefault(); 
    cambiarSeccion(contenedorInicio, contenedorMateriales, linkInicio, linkMateriales);
});

linkMateriales.addEventListener('click', (event) => {
    event.preventDefault(); 
    cambiarSeccion(contenedorMateriales, contenedorInicio, linkMateriales, linkInicio);

    
    if (document.getElementById('materials-grid').children.length === 0) {
        obtenerMateriales();
    }
});