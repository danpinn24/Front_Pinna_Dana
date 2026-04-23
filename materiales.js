// materiales.js

const API_URL = 'https://fakestoreapi.com/products';

const gridMateriales = document.getElementById('materials-grid');
const textoCargando = document.querySelector('.loading-text');

async function obtenerMateriales() {
    try {
        textoCargando.style.display = 'block';
        gridMateriales.innerHTML = '';

        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error(`Error en la petición: ${respuesta.status}`);
        }

        const materiales = await respuesta.json();
        textoCargando.style.display = 'none';

        dibujarTarjetasMateriales(materiales);

    } catch (error) {
        console.error('Hubo un problema al obtener los materiales:', error);
        textoCargando.textContent = 'Error al cargar los materiales. Inténtalo de nuevo más tarde.';
        textoCargando.style.color = 'red';
    }
}

function dibujarTarjetasMateriales(listaMateriales) {
        const materialesAMostrar = listaMateriales.slice(0, 8);

    materialesAMostrar.forEach(material => {
        const card = document.createElement('div');
        card.classList.add('material-card');

                card.innerHTML = `
            <div class="material-img-container">
                <img src="${material.image}" alt="${material.title}">
            </div>
            <div class="material-content">
                <p class="category">${material.category}</p>
                <h4>${material.title}</h4>
                <p class="price">$${material.price.toFixed(2)}</p>
            </div>
        `;

        gridMateriales.appendChild(card);
    });
}